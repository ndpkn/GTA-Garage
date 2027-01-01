import { carHash } from "../app/hash-route";
import { useGaragePhoto } from "../hooks/useGaragePhoto";
import { getVehicleImage } from "../lib/images";
import type { GarageCar } from "../types";
import { CarCard } from "./CarCard";
import { CardCredits } from "./CardCredits";

type GarageCarCardProps = {
  car: GarageCar;
  townUrl?: string | null;
};

export const GarageCarCard = ({ car, townUrl }: GarageCarCardProps) => {
  const photoUrl = useGaragePhoto(car.id, Boolean(car.hasPhoto));
  const stock = getVehicleImage(car.catalogId);
  const imageSrc = photoUrl || stock?.src || null;

  return (
    <>
      <CarCard
        classRu={car.classRu}
        title={car.nickname || car.name}
        subtitle={`${car.name}${car.plate ? ` · ${car.plate}` : ""}`}
        imageSrc={imageSrc}
        imageAlt={car.nickname || car.name}
        href={carHash(car.id)}
      />
      {photoUrl ? null : <CardCredits imagePage={stock?.page} townUrl={townUrl} />}
      {photoUrl && townUrl ? <CardCredits townUrl={townUrl} /> : null}
    </>
  );
};
