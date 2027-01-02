import {
  addCloudPhoto,
  deleteCloudPhoto,
  deleteCloudPhotoById,
  listCloudPhotos,
  loadCloudPhoto,
  loadCloudPhotoById,
  setCloudCoverPhoto,
  type GaragePhotoMeta,
} from "./cloud-store";
import { createId } from "./id";
import { getStoreMode } from "./store-mode";

export type { GaragePhotoMeta };

export type GaragePhoto = GaragePhotoMeta & {
  blob: Blob;
};

type LocalPhotoRecord = {
  blob: Blob;
  cover: boolean;
  sortOrder: number;
};

const DB_NAME = "gta-garage";
const STORE_NAME = "photos";
const DB_VERSION = 2;

const photoKey = (carId: string, photoId: string): string => `${carId}:${photoId}`;

const parsePhotoKey = (key: string): { carId: string; photoId: string } | null => {
  const split = key.indexOf(":");
  if (split <= 0 || split === key.length - 1) return null;
  return { carId: key.slice(0, split), photoId: key.slice(split + 1) };
};

const isLocalRecord = (value: unknown): value is LocalPhotoRecord => {
  return (
    typeof value === "object" &&
    value !== null &&
    "blob" in value &&
    (value as LocalPhotoRecord).blob instanceof Blob
  );
};

const openDb = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Не получилось открыть хранилище фото"));
  });
};

const withStore = async <T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => Promise<T> | T): Promise<T> => {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, mode);
      const store = tx.objectStore(STORE_NAME);
      Promise.resolve(action(store))
        .then((result) => {
          tx.oncomplete = () => resolve(result);
          tx.onerror = () => reject(tx.error ?? new Error("Не получилось обратиться к фото"));
        })
        .catch(reject);
    });
  } finally {
    db.close();
  }
};

const requestToPromise = <T>(request: IDBRequest<T>): Promise<T> => {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Не получилось обратиться к фото"));
  });
};

const readAllEntries = async (): Promise<Array<{ key: string; value: unknown }>> => {
  return withStore("readonly", async (store) => {
    const keys = await requestToPromise(store.getAllKeys());
    const values = await requestToPromise(store.getAll());
    return keys.map((key, index) => ({ key: String(key), value: values[index] }));
  });
};

const migrateLegacyPhotos = async (): Promise<void> => {
  const entries = await readAllEntries();
  const legacy = entries.filter(
    (entry): entry is { key: string; value: Blob } => !entry.key.includes(":") && entry.value instanceof Blob,
  );
  if (legacy.length === 0) return;

  await withStore("readwrite", async (store) => {
    for (const entry of legacy) {
      store.put(
        { blob: entry.value, cover: true, sortOrder: 0 } satisfies LocalPhotoRecord,
        photoKey(entry.key, "cover"),
      );
      store.delete(entry.key);
    }
  });
};

const listLocalRecords = async (carId: string): Promise<GaragePhoto[]> => {
  await migrateLegacyPhotos();
  const entries = await readAllEntries();
  const photos: GaragePhoto[] = [];
  for (const entry of entries) {
    const parsed = parsePhotoKey(entry.key);
    if (!parsed || parsed.carId !== carId || !isLocalRecord(entry.value)) continue;
    photos.push({
      id: parsed.photoId,
      cover: Boolean(entry.value.cover),
      sortOrder: Number(entry.value.sortOrder) || 0,
      blob: entry.value.blob,
    });
  }
  photos.sort((left, right) => Number(right.cover) - Number(left.cover) || left.sortOrder - right.sortOrder);
  return photos;
};

export const listLocalPhotos = async (carId: string): Promise<GaragePhoto[]> => {
  return listLocalRecords(carId);
};

export const addLocalPhoto = async (carId: string, photo: Blob): Promise<GaragePhotoMeta> => {
  const existing = await listLocalRecords(carId);
  const id = createId();
  const sortOrder = existing.reduce((max, item) => Math.max(max, item.sortOrder), -1) + 1;
  const cover = existing.length === 0;
  await withStore("readwrite", (store) => {
    store.put({ blob: photo, cover, sortOrder } satisfies LocalPhotoRecord, photoKey(carId, id));
  });
  return { id, cover, sortOrder };
};

export const loadLocalPhoto = async (carId: string): Promise<Blob | null> => {
  const photos = await listLocalRecords(carId);
  return photos[0]?.blob ?? null;
};

export const loadLocalPhotoById = async (carId: string, photoId: string): Promise<Blob | null> => {
  const photos = await listLocalRecords(carId);
  return photos.find((photo) => photo.id === photoId)?.blob ?? null;
};

export const setLocalCoverPhoto = async (carId: string, photoId: string): Promise<void> => {
  const photos = await listLocalRecords(carId);
  await withStore("readwrite", (store) => {
    for (const photo of photos) {
      store.put(
        { blob: photo.blob, cover: photo.id === photoId, sortOrder: photo.sortOrder } satisfies LocalPhotoRecord,
        photoKey(carId, photo.id),
      );
    }
  });
};

export const deleteLocalPhotoById = async (carId: string, photoId: string): Promise<void> => {
  const photos = await listLocalRecords(carId);
  const remaining = photos.filter((photo) => photo.id !== photoId);
  await withStore("readwrite", (store) => {
    store.delete(photoKey(carId, photoId));
    if (remaining.length > 0 && !remaining.some((photo) => photo.cover)) {
      const next = remaining[0];
      store.put(
        { blob: next.blob, cover: true, sortOrder: next.sortOrder } satisfies LocalPhotoRecord,
        photoKey(carId, next.id),
      );
    }
  });
};

export const deleteLocalPhoto = async (carId: string): Promise<void> => {
  await migrateLegacyPhotos();
  const entries = await readAllEntries();
  await withStore("readwrite", (store) => {
    for (const entry of entries) {
      if (entry.key === carId || entry.key.startsWith(`${carId}:`)) {
        store.delete(entry.key);
      }
    }
  });
};

export const listLocalPhotoIds = async (): Promise<string[]> => {
  await migrateLegacyPhotos();
  const entries = await readAllEntries();
  return entries.map((entry) => entry.key);
};

export const listPhotos = async (carId: string): Promise<GaragePhotoMeta[]> => {
  if (getStoreMode() === "cloud") {
    return listCloudPhotos(carId);
  }
  const photos = await listLocalRecords(carId);
  return photos.map(({ id, cover, sortOrder }) => ({ id, cover, sortOrder }));
};

export const addPhoto = async (carId: string, photo: Blob): Promise<GaragePhotoMeta> => {
  if (getStoreMode() === "cloud") {
    return addCloudPhoto(carId, photo);
  }
  return addLocalPhoto(carId, photo);
};

export const savePhoto = async (carId: string, photo: Blob): Promise<void> => {
  await addPhoto(carId, photo);
};

export const loadPhoto = async (carId: string): Promise<Blob | null> => {
  if (getStoreMode() === "cloud") {
    return loadCloudPhoto(carId);
  }
  return loadLocalPhoto(carId);
};

export const loadPhotoById = async (carId: string, photoId: string): Promise<Blob | null> => {
  if (getStoreMode() === "cloud") {
    return loadCloudPhotoById(carId, photoId);
  }
  return loadLocalPhotoById(carId, photoId);
};

export const setCoverPhoto = async (carId: string, photoId: string): Promise<void> => {
  if (getStoreMode() === "cloud") {
    await setCloudCoverPhoto(carId, photoId);
    return;
  }
  await setLocalCoverPhoto(carId, photoId);
};

export const deletePhotoById = async (carId: string, photoId: string): Promise<void> => {
  if (getStoreMode() === "cloud") {
    await deleteCloudPhotoById(carId, photoId);
    return;
  }
  await deleteLocalPhotoById(carId, photoId);
};

export const deletePhoto = async (carId: string): Promise<void> => {
  if (getStoreMode() === "cloud") {
    await deleteCloudPhoto(carId);
    return;
  }
  await deleteLocalPhoto(carId);
};
