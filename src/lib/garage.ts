import type { GarageCar, Vehicle } from "../types";
import { prefillFromVehicle } from "./catalog";
import { createId } from "./id";

export const createGarageCar = (vehicle: Vehicle): GarageCar => {
  return {
    id: createId(),
    ...prefillFromVehicle(vehicle),
    addedAt: new Date().toISOString(),
  };
};
