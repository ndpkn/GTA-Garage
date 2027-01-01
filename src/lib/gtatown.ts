import { vehicles } from "./catalog";
import type { Vehicle } from "../types";

export const GTATOWN_URL = "https://gtatown.com/creators/data/vehicles.json";
export const GTATOWN_CACHE_KEY = "gta-garage-gtatown";
export const GTATOWN_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export type GtaTownEntry = {
  slug: string;
  name: string;
  type: string;
  class: string;
  manufacturer: string | null;
  speed: number | null;
  acceleration: number | null;
  handling: number | null;
  offroad: number | null;
  strength: number | null;
  top_speed_mph: number | null;
  seats: number | null;
  drivetrain: string | null;
  price: number | null;
  real_life: string | null;
  summary: string | null;
  url: string;
};

type GtaTownDocument = {
  updated?: string;
  entries: GtaTownEntry[];
};

type GtaTownCache = {
  fetchedAt: string;
  document: GtaTownDocument;
};

export type GtaTownStatus = "loading" | "ready" | "stale" | "error";

const TOWN_ALIASES: Record<string, string> = {
  mammatus: "Lapwing Mammatus",
  "72-deviant": "'72 Schyster Deviant",
  "stanley-furrow-tc2350": "Stanley Furrow TC 2350",
  "kit-car": "Reynolds Kit Car",
  ambulance: "Declasse Ambulance",
  "ambulance-truck": "Interstate Ambulance",
  "lapwing-300-h": "Lapwing 300-H",
  "b3000-b3000-excavator": "B3000 Excavator",
  "dump-dump": "Dump",
  "lifta-lifta": "Lifta",
  "th42-th42-telehandler": "TH42 Telehandler",
  "vapid-stanier-g2-taxi": "Taxi",
  "brute-rental-bus": "Brute Rental Bus",
  "meteor-duster": "Bottcher Duster",
  "immortal-bmx": "Tuff BMX",
};

const normalize = (value: unknown): string => {
  return String(value || "")
    .toLowerCase()
    .replace(/ü/g, "u")
    .replace(/ё/g, "е")
    .replace(/[^a-z0-9а-я]+/gi, " ")
    .trim();
};

const compact = (value: unknown): string => normalize(value).replace(/\s+/g, "");

const isBaseEntry = (entry: GtaTownEntry): boolean => {
  return Boolean(entry.class) && !entry.class.startsWith("Standout:");
};

const isFresh = (fetchedAt: string): boolean => {
  const time = Date.parse(fetchedAt);
  return Number.isFinite(time) && Date.now() - time < GTATOWN_MAX_AGE_MS;
};

const readCache = (): GtaTownCache | null => {
  const raw = localStorage.getItem(GTATOWN_CACHE_KEY);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const cache = parsed as GtaTownCache;
    if (typeof cache.fetchedAt !== "string" || !Array.isArray(cache.document?.entries)) return null;
    return cache;
  } catch {
    return null;
  }
};

const writeCache = (document: GtaTownDocument): void => {
  const cache: GtaTownCache = { fetchedAt: new Date().toISOString(), document };
  localStorage.setItem(GTATOWN_CACHE_KEY, JSON.stringify(cache));
};

const fetchTownDocument = async (): Promise<GtaTownDocument> => {
  const response = await fetch(GTATOWN_URL);
  if (!response.ok) {
    throw new Error("GTA Town request failed");
  }
  const document = (await response.json()) as GtaTownDocument;
  if (!Array.isArray(document.entries)) {
    throw new Error("GTA Town payload is invalid");
  }
  return document;
};

export const loadGtaTown = async (): Promise<{ document: GtaTownDocument; status: GtaTownStatus }> => {
  const cached = readCache();
  if (cached && isFresh(cached.fetchedAt)) {
    return { document: cached.document, status: "ready" };
  }

  try {
    const document = await fetchTownDocument();
    writeCache(document);
    return { document, status: "ready" };
  } catch {
    if (cached) return { document: cached.document, status: "stale" };
    return { document: { entries: [] }, status: "error" };
  }
};

const entryKeys = (entry: GtaTownEntry): Set<string> => {
  const keys = new Set<string>();
  keys.add(compact(entry.name));
  keys.add(compact(entry.name.replace(/^'\d{2}\s+/, "")));
  if (entry.manufacturer) {
    keys.add(compact(`${entry.manufacturer} ${entry.name.replace(/^'\d{2}\s+/, "")}`));
  }
  return keys;
};

const vehicleKeys = (vehicle: Vehicle): Set<string> => {
  const keys = new Set<string>();
  keys.add(compact(vehicle.name));
  keys.add(compact(vehicle.model));
  keys.add(compact(`${vehicle.manufacturer ?? ""} ${vehicle.model}`));
  if (vehicle.year) {
    const yy = String(vehicle.year % 100).padStart(2, "0");
    keys.add(compact(`'${yy} ${vehicle.manufacturer ?? ""} ${vehicle.model}`));
    keys.add(compact(`${yy} ${vehicle.model}`));
    keys.add(compact(`${vehicle.model} ${vehicle.year}`));
  }
  return keys;
};

const entryYear = (entry: GtaTownEntry): number | null => {
  const match = entry.name.match(/(?:^'(\d{2})\b|\b(19\d{2}|20\d{2})\b)/);
  if (!match) return null;
  if (match[1]) {
    const year = Number(match[1]);
    return year >= 30 ? 1900 + year : 2000 + year;
  }
  return Number(match[2]);
};

const yearsCompatible = (vehicle: Vehicle, entry: GtaTownEntry): boolean => {
  const year = entryYear(entry);
  if (vehicle.year && year) return vehicle.year === year;
  if (vehicle.year && !year) return false;
  if (!vehicle.year && year) return false;
  return true;
};

export const matchTownEntries = (entries: GtaTownEntry[]): Record<string, GtaTownEntry> => {
  const base = entries.filter(isBaseEntry);
  const byName = new Map<string, GtaTownEntry[]>();
  for (const entry of base) {
    for (const key of entryKeys(entry)) {
      const list = byName.get(key) ?? [];
      list.push(entry);
      byName.set(key, list);
    }
  }

  const matched: Record<string, GtaTownEntry> = {};
  for (const vehicle of vehicles) {
    const alias = TOWN_ALIASES[vehicle.id];
    if (alias) {
      const hit = base.find((entry) => compact(entry.name) === compact(alias));
      if (hit) {
        matched[vehicle.id] = hit;
        continue;
      }
    }

    const exact = base.filter((entry) => compact(entry.name) === compact(vehicle.name));
    if (exact.length === 1) {
      matched[vehicle.id] = exact[0];
      continue;
    }

    const candidates = new Map<string, GtaTownEntry>();
    for (const key of vehicleKeys(vehicle)) {
      for (const entry of byName.get(key) ?? []) {
        candidates.set(entry.slug, entry);
      }
    }

    const list = [...candidates.values()].filter((entry) => {
      if (vehicle.class && entry.class && entry.class !== vehicle.class) return false;
      if (
        vehicle.manufacturer &&
        entry.manufacturer &&
        compact(vehicle.manufacturer) !== compact(entry.manufacturer)
      ) {
        return false;
      }
      return yearsCompatible(vehicle, entry);
    });

    if (list.length === 1) {
      matched[vehicle.id] = list[0];
    }
  }

  return matched;
};
