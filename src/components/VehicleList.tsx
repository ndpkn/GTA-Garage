import { useGtaTown } from "../app/gtatown-context";
import { getVehicleImage } from "../lib/images";
import { viewFromVehicle } from "../lib/vehicle-view";
import type { Vehicle } from "../types";
import { CarCard } from "./CarCard";
import { CardCredits } from "./CardCredits";

type VehicleListProps = {
  title?: string;
  vehicles: Vehicle[];
  onPick: (vehicle: Vehicle) => void;
  subtitle?: (vehicle: Vehicle) => string;
};

const defaultSubtitle = (vehicle: Vehicle): string => {
  return vehicle.manufacturer || "производитель не сверен";
};

export const VehicleList = ({ title, vehicles, onPick, subtitle = defaultSubtitle }: VehicleListProps) => {
  const { byCatalogId } = useGtaTown();

  return (
    <div className={title ? "stack" : undefined}>
      {title ? <h3>{title}</h3> : null}
      <ul className="car-list">
        {vehicles.map((vehicle) => {
          const image = getVehicleImage(vehicle.id);
          const town = byCatalogId[vehicle.id];
          const view = viewFromVehicle(vehicle, town);
          return (
            <li key={vehicle.id}>
              <CarCard
                classRu={vehicle.classRu}
                title={vehicle.name}
                subtitle={subtitle(vehicle)}
                imageSrc={image?.src}
                imageAlt={vehicle.name}
                onClick={() => onPick(vehicle)}
              />
              <CardCredits imagePage={image?.page} townUrl={view.townUsed ? view.townUrl : null} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};
