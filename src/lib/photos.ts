const DB_NAME = "gta-garage";
const STORE_NAME = "photos";
const DB_VERSION = 1;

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

const runStore = async <T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> => {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, mode);
      const request = action(tx.objectStore(STORE_NAME));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("Не получилось обратиться к фото"));
    });
  } finally {
    db.close();
  }
};

export const savePhoto = async (carId: string, photo: Blob): Promise<void> => {
  await runStore("readwrite", (store) => store.put(photo, carId));
};

export const loadPhoto = async (carId: string): Promise<Blob | null> => {
  const value = await runStore("readonly", (store) => store.get(carId));
  return value instanceof Blob ? value : null;
};

export const deletePhoto = async (carId: string): Promise<void> => {
  await runStore("readwrite", (store) => store.delete(carId));
};
