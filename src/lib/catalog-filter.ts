import type { Vehicle } from "../types";
import type { CatalogFilters, CatalogSort } from "./catalog-ui";
import type { GtaTownEntry } from "./gtatown";
import { parseOptionalNumber, viewFromVehicle, type VehicleView } from "./vehicle-view";

export type CatalogVehicleView = {
  vehicle: Vehicle;
  view: VehicleView;
};

const inRange = (value: number | null, minRaw: string, maxRaw: string): boolean => {
  const min = parseOptionalNumber(minRaw);
  const max = parseOptionalNumber(maxRaw);
  if (min == null && max == null) return true;
  if (value == null) return false;
  if (min != null && value < min) return false;
  if (max != null && value > max) return false;
  return true;
};

export const catalogViews = (
  vehicles: Vehicle[],
  townById: Record<string, GtaTownEntry>,
): CatalogVehicleView[] => {
  return vehicles.map((vehicle) => ({
    vehicle,
    view: viewFromVehicle(vehicle, townById[vehicle.id]),
  }));
};

export const filterCatalogViews = (
  items: CatalogVehicleView[],
  classFilter: string,
  filters: CatalogFilters,
): CatalogVehicleView[] => {
  return items.filter(({ vehicle, view }) => {
    if (classFilter && vehicle.classRu !== classFilter) return false;
    if (filters.manufacturer && vehicle.manufacturer !== filters.manufacturer) return false;
    if (filters.drivetrain && view.drivetrain !== filters.drivetrain) return false;
    if (filters.seats) {
      const seats = parseOptionalNumber(filters.seats);
      if (seats == null || view.seats.value !== seats) return false;
    }
    if (!inRange(view.stats.speed.value, filters.speedMin, filters.speedMax)) return false;
    if (!inRange(view.price, filters.priceMin, filters.priceMax)) return false;
    return true;
  });
};

const compareNullable = (left: number | null, right: number | null): number => {
  if (left == null && right == null) return 0;
  if (left == null) return 1;
  if (right == null) return -1;
  return right - left;
};

export const sortCatalogViews = (items: CatalogVehicleView[], sort: CatalogSort): CatalogVehicleView[] => {
  const next = items.slice();
  next.sort((left, right) => {
    if (sort === "speed") {
      return compareNullable(left.view.stats.speed.value, right.view.stats.speed.value) ||
        left.vehicle.name.localeCompare(right.vehicle.name, "ru");
    }
    if (sort === "price") {
      return compareNullable(left.view.price, right.view.price) || left.vehicle.name.localeCompare(right.vehicle.name, "ru");
    }
    if (sort === "class") {
      return left.vehicle.classRu.localeCompare(right.vehicle.classRu, "ru") ||
        left.vehicle.name.localeCompare(right.vehicle.name, "ru");
    }
    return left.vehicle.name.localeCompare(right.vehicle.name, "ru");
  });
  return next;
};

export const catalogSeatOptions = (items: CatalogVehicleView[]): number[] => {
  const seen = new Set<number>();
  for (const item of items) {
    if (item.view.seats.value != null) seen.add(item.view.seats.value);
  }
  return [...seen].sort((left, right) => left - right);
};
