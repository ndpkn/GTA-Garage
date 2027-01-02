import catalogJson from "../data/vehicles.json";
import type { CatalogDocument, GarageCarDraft, TextMatch, Vehicle } from "../types";

const catalog = catalogJson as CatalogDocument;

export const vehicles: Vehicle[] = catalog.vehicles;
export const catalogMeta: CatalogDocument = catalog;

export const getVehicle = (id: string): Vehicle | null => {
  return vehicles.find((vehicle) => vehicle.id === id) ?? null;
};

const normalize = (value: unknown): string => {
  return String(value || "")
    .toLowerCase()
    .replace(/ü/g, "u")
    .replace(/ё/g, "е")
    .replace(/[^a-z0-9а-я]+/gi, " ")
    .trim();
};

const haystack = (vehicle: Vehicle): string => {
  return normalize(
    [vehicle.name, vehicle.model, vehicle.manufacturer, vehicle.classRu, ...(vehicle.aliases || [])].join(" "),
  );
};

export const searchVehicles = (query: string): Vehicle[] => {
  const needle = normalize(query);
  if (!needle) return vehicles;
  return vehicles.filter((vehicle) => haystack(vehicle).includes(needle));
};

export const catalogClasses = (): string[] => {
  const seen = new Set<string>();
  const classes: string[] = [];
  for (const vehicle of vehicles) {
    if (seen.has(vehicle.classRu)) continue;
    seen.add(vehicle.classRu);
    classes.push(vehicle.classRu);
  }
  return classes;
};

export const catalogManufacturers = (): string[] => {
  const seen = new Set<string>();
  for (const vehicle of vehicles) {
    if (vehicle.manufacturer) seen.add(vehicle.manufacturer);
  }
  return [...seen].sort((left, right) => left.localeCompare(right, "ru"));
};

export const matchFromText = (text: string): TextMatch[] => {
  const normalized = normalize(text);
  if (!normalized) return [];

  const scored: TextMatch[] = [];
  for (const vehicle of vehicles) {
    let score = 0;
    let matched = "";
    for (const alias of vehicle.aliases) {
      const aliasNorm = normalize(alias);
      if (aliasNorm.length < 3) continue;
      if (normalized.includes(aliasNorm)) {
        const aliasScore = aliasNorm.length * 4 + (aliasNorm.includes(" ") ? 8 : 0);
        if (aliasScore > score) {
          score = aliasScore;
          matched = alias;
        }
      }
    }
    const model = normalize(vehicle.model);
    if (model.length >= 4 && normalized.includes(model)) {
      score = Math.max(score, model.length * 3);
      matched = matched || vehicle.model;
    }
    if (score > 0) {
      scored.push({ vehicle, score, matched });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.vehicle.name.localeCompare(b.vehicle.name));
  return scored.slice(0, 8);
};

export const prefillFromVehicle = (vehicle: Vehicle): GarageCarDraft => {
  return {
    catalogId: vehicle.id,
    name: vehicle.name,
    manufacturer: vehicle.manufacturer ?? "",
    manufacturerUncertain: vehicle.manufacturerUncertain || !vehicle.manufacturer,
    model: vehicle.model,
    year: vehicle.year,
    classRu: vehicle.classRu,
    nickname: vehicle.name,
    plate: "",
    color: "",
    location: "",
    notes: "",
    condition: "сток",
    stats: vehicle.stats,
    seats: vehicle.seats,
    tracker: vehicle.tracker,
    sellValue: vehicle.sellValue,
    registerCost: vehicle.registerCost,
    hasPhoto: false,
  };
};
