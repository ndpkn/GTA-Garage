import { useEffect, useState } from "react";
import { loadPhoto } from "../lib/photos";

export const useGaragePhoto = (carId: string | undefined, enabled: boolean, revision = 0): string => {
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!carId || !enabled) {
      setUrl("");
      return;
    }

    let alive = true;
    let objectUrl = "";

    loadPhoto(carId)
      .then((blob) => {
        if (!alive || !blob) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => {
        if (alive) setUrl("");
      });

    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [carId, enabled, revision]);

  return url;
};
