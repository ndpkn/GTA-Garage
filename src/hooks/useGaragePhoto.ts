import { useEffect, useState } from "react";
import { loadPhoto } from "../lib/photos";
import { clearCachedCoverUrl, getCachedCoverUrl, setCachedCoverUrl } from "../lib/photo-cache";

export const useGaragePhoto = (carId: string | undefined, enabled: boolean, revision = 0): string => {
  const [url, setUrl] = useState(() => (carId && enabled ? getCachedCoverUrl(carId) : ""));

  useEffect(() => {
    if (!carId || !enabled) {
      setUrl("");
      return;
    }

    const cached = getCachedCoverUrl(carId);
    if (cached && revision === 0) {
      setUrl(cached);
      return;
    }

    let alive = true;

    loadPhoto(carId)
      .then((blob) => {
        if (!alive) return;
        if (!blob) {
          clearCachedCoverUrl(carId);
          setUrl("");
          return;
        }
        const objectUrl = URL.createObjectURL(blob);
        setCachedCoverUrl(carId, objectUrl);
        setUrl(objectUrl);
      })
      .catch(() => {
        if (alive) setUrl(getCachedCoverUrl(carId));
      });

    return () => {
      alive = false;
    };
  }, [carId, enabled, revision]);

  return url;
};
