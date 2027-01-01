import type { GarageCar, SourcedField, Vehicle, VehicleStats } from "../types";
import type { GtaTownEntry } from "./gtatown";

export type VehicleView = {
  stats: VehicleStats;
  seats: SourcedField;
  tracker: SourcedField;
  sellValue: SourcedField;
  registerCost: SourcedField;
  topSpeedMph: number | null;
  drivetrain: string | null;
  price: number | null;
  realLife: string | null;
  summary: string | null;
  townUrl: string | null;
  townUsed: boolean;
};

const townField = (value: number | null | undefined): SourcedField | null => {
  if (value == null) return null;
  return { value, uncertain: false, sources: ["GTA Town"] };
};

const pickField = (townValue: number | null | undefined, fallback: SourcedField): SourcedField => {
  return townField(townValue) ?? fallback;
};

const pickStats = (town: GtaTownEntry | undefined, fallback: VehicleStats): VehicleStats => {
  return {
    speed: pickField(town?.speed, fallback.speed),
    acceleration: pickField(town?.acceleration, fallback.acceleration),
    handling: pickField(town?.handling, fallback.handling),
    offroad: pickField(town?.offroad, fallback.offroad),
    strength: pickField(town?.strength, fallback.strength),
  };
};

export const viewFromVehicle = (vehicle: Vehicle, town?: GtaTownEntry): VehicleView => {
  const stats = pickStats(town, vehicle.stats);
  const seats = pickField(town?.seats, vehicle.seats);
  const townUsed = Boolean(
    town &&
      (town.speed != null ||
        town.acceleration != null ||
        town.handling != null ||
        town.offroad != null ||
        town.strength != null ||
        town.seats != null ||
        town.top_speed_mph != null ||
        town.drivetrain ||
        town.price != null ||
        town.real_life ||
        town.summary),
  );

  return {
    stats,
    seats,
    tracker: vehicle.tracker,
    sellValue: vehicle.sellValue,
    registerCost: vehicle.registerCost,
    topSpeedMph: town?.top_speed_mph ?? null,
    drivetrain: town?.drivetrain ?? null,
    price: town?.price ?? null,
    realLife: town?.real_life ?? null,
    summary: town?.summary ?? null,
    townUrl: town?.url ?? null,
    townUsed,
  };
};

export const viewFromGarageCar = (car: GarageCar, catalog: Vehicle | null, town?: GtaTownEntry): VehicleView => {
  if (catalog) return viewFromVehicle(catalog, town);
  return viewFromVehicle(
    {
      id: car.catalogId,
      name: car.name,
      model: car.model,
      manufacturer: car.manufacturer,
      manufacturerUncertain: car.manufacturerUncertain,
      year: car.year,
      class: "",
      classRu: car.classRu,
      aliases: [],
      stats: car.stats,
      seats: car.seats,
      tracker: car.tracker,
      sellValue: car.sellValue,
      registerCost: car.registerCost,
      sources: [],
    },
    town,
  );
};

export const drivetrainLabel = (value: string | null): string | null => {
  if (value === "AWD") return "полный";
  if (value === "FWD") return "передний";
  if (value === "RWD") return "задний";
  return value;
};
