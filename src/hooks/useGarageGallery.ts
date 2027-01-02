import { useEffect, useState } from "react";
import { listPhotos, loadPhotoById, type GaragePhotoMeta } from "../lib/photos";

export type GalleryItem = GaragePhotoMeta & {
  url: string;
};

export const useGarageGallery = (carId: string | undefined, revision = 0): GalleryItem[] => {
  const [photos, setPhotos] = useState<GalleryItem[]>([]);

  useEffect(() => {
    let alive = true;
    let created: GalleryItem[] = [];

    const load = async () => {
      if (!carId) {
        setPhotos([]);
        return;
      }
      const metas = await listPhotos(carId);
      const items: GalleryItem[] = [];
      for (const meta of metas) {
        const blob = await loadPhotoById(carId, meta.id);
        if (!blob) continue;
        items.push({ ...meta, url: URL.createObjectURL(blob) });
      }
      created = items;
      if (!alive) {
        for (const item of items) URL.revokeObjectURL(item.url);
        return;
      }
      setPhotos(items);
    };

    load().catch(() => {
      if (alive) setPhotos([]);
    });

    return () => {
      alive = false;
      for (const item of created) URL.revokeObjectURL(item.url);
    };
  }, [carId, revision]);

  return photos;
};
