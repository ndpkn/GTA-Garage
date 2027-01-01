import catalog from "../data/vehicles.json";

export const vehicles = catalog.vehicles;
export const catalogMeta = catalog;

export function getVehicle(id) {
  return vehicles.find((vehicle) => vehicle.id === id) ?? null;
}

export function searchVehicles(query) {
  const needle = normalize(query);
  if (!needle) return vehicles;
  return vehicles.filter((vehicle) => haystack(vehicle).includes(needle));
}

export function matchFromText(text) {
  const normalized = normalize(text);
  if (!normalized) return [];

  const scored = [];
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
}

export function prefillFromVehicle(vehicle) {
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
  };
}

function haystack(vehicle) {
  return normalize([vehicle.name, vehicle.model, vehicle.manufacturer, vehicle.classRu, ...(vehicle.aliases || [])].join(" "));
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/ü/g, "u")
    .replace(/ё/g, "е")
    .replace(/[^a-z0-9а-я]+/gi, " ")
    .trim();
}
