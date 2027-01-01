import type { GarageCar, Profile } from "../types";

const PROFILE_KEY = "gta-garage-profile";
const CARS_KEY = "gta-garage-cars";

const DEFAULT_PROFILE: Profile = { name: "Денис", signedIn: false, email: "" };

const isProfile = (value: unknown): value is Profile => {
  if (typeof value !== "object" || value === null) return false;
  const profile = value as Profile;
  return typeof profile.name === "string" && typeof profile.signedIn === "boolean";
};

export const loadProfile = (): Profile => {
  const raw = localStorage.getItem(PROFILE_KEY);
  if (!raw) return DEFAULT_PROFILE;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isProfile(parsed)) return DEFAULT_PROFILE;
    return {
      name: parsed.name,
      signedIn: parsed.signedIn,
      email: typeof parsed.email === "string" ? parsed.email : "",
    };
  } catch {
    return DEFAULT_PROFILE;
  }
};

export const saveProfile = (profile: Profile): void => {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

export const loadCars = (): GarageCar[] => {
  const raw = localStorage.getItem(CARS_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GarageCar[]) : [];
  } catch {
    return [];
  }
};

export const saveCars = (cars: GarageCar[]): void => {
  localStorage.setItem(CARS_KEY, JSON.stringify(cars));
};

export const clearLocalGarage = (): void => {
  localStorage.removeItem(CARS_KEY);
};
