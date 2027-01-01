const PROFILE_KEY = "gta-garage-profile";
const CARS_KEY = "gta-garage-cars";

export function loadProfile() {
  const raw = localStorage.getItem(PROFILE_KEY);
  if (!raw) {
    return { name: "Денис", signedIn: false };
  }
  try {
    return JSON.parse(raw);
  } catch {
    return { name: "Денис", signedIn: false };
  }
}

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadCars() {
  const raw = localStorage.getItem(CARS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCars(cars) {
  localStorage.setItem(CARS_KEY, JSON.stringify(cars));
}
