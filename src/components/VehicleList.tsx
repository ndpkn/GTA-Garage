import { catalogVehicleHash } from "../app/hash-route";
import { getVehicleImage } from "../lib/images";
import type { CatalogViewMode } from "../lib/catalog-ui";
import type { Vehicle } from "../types";
import { CarCard } from "./CarCard";

type VehicleListProps = {
  title?: string;
  vehicles: Vehicle[];
  onPick?: (vehicle: Vehicle) => void;
  subtitle?: (vehicle: Vehicle) => string;
  layout?: CatalogViewMode;
  browse?: boolean;
  onBrowse?: () => void;
};

const defaultSubtitle = (vehicle: Vehicle): string => {
  return vehicle.manufacturer || "производитель не сверен";
};

export const VehicleList = ({
  title,
  vehicles,
  onPick,
  subtitle = defaultSubtitle,
  layout = "list",
  browse = false,
  onBrowse,
}: VehicleListProps) => {
  return (
    <div className={title ? "stack" : undefined}>
      {title ? <h3>{title}</h3> : null}
      <ul className={layout === "cards" ? "car-list car-list-cards" : "car-list"}>
        {vehicles.map((vehicle) => {
          const image = getVehicleImage(vehicle.id);
          return (
            <li key={vehicle.id}>
              {browse ? (
                <CarCard
                  classRu={vehicle.classRu}
                  title={vehicle.name}
                  subtitle={subtitle(vehicle)}
                  imageSrc={image?.src}
                  imageAlt={vehicle.name}
                  layout={layout}
                  href={catalogVehicleHash(vehicle.id)}
                  onClick={onBrowse}
                />
              ) : (
                <CarCard
                  classRu={vehicle.classRu}
                  title={vehicle.name}
                  subtitle={subtitle(vehicle)}
                  imageSrc={image?.src}
                  imageAlt={vehicle.name}
                  layout={layout}
                  onClick={() => onPick?.(vehicle)}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
