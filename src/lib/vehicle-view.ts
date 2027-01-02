import type { GarageCar, GarageStats, SourcedField, Vehicle, VehicleStats } from "../types";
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

const vehicleFromGarageCar = (car: GarageCar): Vehicle => {
  return {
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
  };
};

const preferCarField = (carField: SourcedField, fallback: SourcedField): SourcedField => {
  if (carField.sources.includes("Гараж") || carField.value != null) return carField;
  return fallback;
};

const extraField = (field: SourcedField | undefined): SourcedField | null => {
  if (!field) return null;
  if (field.sources.includes("Гараж") || field.value != null) return field;
  return null;
};

const preferExtraNumber = (field: SourcedField | undefined, fallback: number | null): number | null => {
  const owned = extraField(field);
  return owned ? owned.value : fallback;
};

const preferExtraText = (owned: boolean, value: string | null | undefined, fallback: string | null): string | null => {
  if (owned) return value ?? null;
  return fallback;
};

export const sourcedNumber = (value: number | null): SourcedField => {
  return { value, uncertain: false, sources: ["Гараж"] };
};

export const garageStatsFromView = (view: VehicleView): GarageStats => {
  return {
    ...view.stats,
    topSpeedMph: sourcedNumber(view.topSpeedMph),
    drivetrain: view.drivetrain,
    price: sourcedNumber(view.price),
    realLife: view.realLife,
  };
};

export const viewFromGarageCar = (car: GarageCar, catalog: Vehicle | null, town?: GtaTownEntry): VehicleView => {
  const catalogView = viewFromVehicle(catalog ?? vehicleFromGarageCar(car), town);
  const extrasOwned = Boolean(
    car.stats.topSpeedMph ||
      car.stats.price ||
      car.stats.drivetrain !== undefined ||
      car.stats.realLife !== undefined,
  );

  return {
    ...catalogView,
    stats: {
      speed: preferCarField(car.stats.speed, catalogView.stats.speed),
      acceleration: preferCarField(car.stats.acceleration, catalogView.stats.acceleration),
      handling: preferCarField(car.stats.handling, catalogView.stats.handling),
      offroad: preferCarField(car.stats.offroad, catalogView.stats.offroad),
      strength: preferCarField(car.stats.strength, catalogView.stats.strength),
    },
    seats: preferCarField(car.seats, catalogView.seats),
    tracker: preferCarField(car.tracker, catalogView.tracker),
    sellValue: preferCarField(car.sellValue, catalogView.sellValue),
    registerCost: preferCarField(car.registerCost, catalogView.registerCost),
    topSpeedMph: preferExtraNumber(car.stats.topSpeedMph, catalogView.topSpeedMph),
    drivetrain: preferExtraText(extrasOwned, car.stats.drivetrain, catalogView.drivetrain),
    price: preferExtraNumber(car.stats.price, catalogView.price),
    realLife: preferExtraText(extrasOwned, car.stats.realLife, catalogView.realLife),
  };
};

export const drivetrainLabel = (value: string | null): string | null => {
  if (value === "AWD") return "полный";
  if (value === "FWD") return "передний";
  if (value === "RWD") return "задний";
  return value;
};

export const parseOptionalNumber = (raw: string): number | null => {
  const trimmed = raw.trim().replace(",", ".");
  if (!trimmed) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
};
