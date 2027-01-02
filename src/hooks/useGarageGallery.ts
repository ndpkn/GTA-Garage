import { useEffect, useRef, useState } from "react";
import { listPhotos, loadPhotoById, type GaragePhotoMeta } from "../lib/photos";

export type GalleryItem = GaragePhotoMeta & {
  url: string;
};

type GarageGalleryState = {
  photos: GalleryItem[];
  loading: boolean;
};

const revokeAll = (items: GalleryItem[]) => {
  for (const item of items) URL.revokeObjectURL(item.url);
};

export const useGarageGallery = (carId: string | undefined, revision = 0): GarageGalleryState => {
  const [photos, setPhotos] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(Boolean(carId));
  const photosRef = useRef<GalleryItem[]>([]);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => {
    let alive = true;

    const load = async () => {
      if (!carId) {
        revokeAll(photosRef.current);
        photosRef.current = [];
        setPhotos([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      const metas = await listPhotos(carId);
      const items: GalleryItem[] = [];
      for (const meta of metas) {
        const blob = await loadPhotoById(carId, meta.id);
        if (!blob) continue;
        items.push({ ...meta, url: URL.createObjectURL(blob) });
      }

      if (!alive) {
        revokeAll(items);
        return;
      }

      const previous = photosRef.current;
      photosRef.current = items;
      setPhotos(items);
      setLoading(false);
      revokeAll(previous);
    };

    load().catch(() => {
      if (!alive) return;
      revokeAll(photosRef.current);
      photosRef.current = [];
      setPhotos([]);
      setLoading(false);
    });

    return () => {
      alive = false;
    };
  }, [carId, revision]);

  useEffect(() => {
    return () => {
      revokeAll(photosRef.current);
      photosRef.current = [];
    };
  }, []);

  return { photos, loading };
};
