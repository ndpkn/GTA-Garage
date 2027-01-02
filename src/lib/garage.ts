import type { GarageCar, Vehicle } from "../types";
import { prefillFromVehicle } from "./catalog";
import type { GtaTownEntry } from "./gtatown";
import { createId } from "./id";
import { garageStatsFromView, viewFromVehicle } from "./vehicle-view";

export const createGarageCar = (vehicle: Vehicle, town?: GtaTownEntry): GarageCar => {
  const view = viewFromVehicle(vehicle, town);
  return {
    id: createId(),
    ...prefillFromVehicle(vehicle),
    stats: garageStatsFromView(view),
    seats: view.seats,
    addedAt: new Date().toISOString(),
  };
};
