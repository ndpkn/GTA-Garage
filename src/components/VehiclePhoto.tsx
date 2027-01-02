import { useEffect, useState } from "react";

export const VEHICLE_PLACEHOLDER_SRC = "/gta-vi-placeholder.svg";

type VehiclePhotoProps = {
  src?: string | null;
  alt: string;
  className?: string;
};

export const VehiclePhoto = ({ src, alt, className }: VehiclePhotoProps) => {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <img
      className={className}
      src={showPhoto ? (src ?? VEHICLE_PLACEHOLDER_SRC) : VEHICLE_PLACEHOLDER_SRC}
      alt={showPhoto ? alt : "GTA VI"}
      onError={() => setFailed(true)}
    />
  );
};
