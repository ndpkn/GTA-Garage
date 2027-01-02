export type CatalogViewMode = "cards" | "list";

export type CatalogSort = "name" | "speed" | "price" | "class";

export type CatalogFilters = {
  manufacturer: string;
  speedMin: string;
  speedMax: string;
  seats: string;
  drivetrain: string;
  priceMin: string;
  priceMax: string;
};

export type CatalogUiState = {
  query: string;
  classFilter: string;
  scrollY: number;
  sort: CatalogSort;
  filters: CatalogFilters;
};

const VIEW_KEY = "gta-garage-catalog-view";
const UI_KEY = "gta-garage-catalog-ui";

let lastCatalogScrollY = 0;
let catalogScrollReady = false;

export const emptyCatalogFilters = (): CatalogFilters => ({
  manufacturer: "",
  speedMin: "",
  speedMax: "",
  seats: "",
  drivetrain: "",
  priceMin: "",
  priceMax: "",
});

export const defaultCatalogUi = (): CatalogUiState => ({
  query: "",
  classFilter: "",
  scrollY: lastCatalogScrollY,
  sort: "name",
  filters: emptyCatalogFilters(),
});

const isViewMode = (value: string | null): value is CatalogViewMode => {
  return value === "cards" || value === "list";
};

const isCatalogSort = (value: unknown): value is CatalogSort => {
  return value === "name" || value === "speed" || value === "price" || value === "class";
};

const readFilters = (value: unknown): CatalogFilters => {
  const fallback = emptyCatalogFilters();
  if (typeof value !== "object" || value === null) return fallback;
  const source = value as Partial<CatalogFilters>;
  return {
    manufacturer: typeof source.manufacturer === "string" ? source.manufacturer : "",
    speedMin: typeof source.speedMin === "string" ? source.speedMin : "",
    speedMax: typeof source.speedMax === "string" ? source.speedMax : "",
    seats: typeof source.seats === "string" ? source.seats : "",
    drivetrain: typeof source.drivetrain === "string" ? source.drivetrain : "",
    priceMin: typeof source.priceMin === "string" ? source.priceMin : "",
    priceMax: typeof source.priceMax === "string" ? source.priceMax : "",
  };
};

export const loadCatalogView = (): CatalogViewMode => {
  const stored = localStorage.getItem(VIEW_KEY);
  return isViewMode(stored) ? stored : "list";
};

export const saveCatalogView = (view: CatalogViewMode): void => {
  localStorage.setItem(VIEW_KEY, view);
};

export const loadCatalogUi = (): CatalogUiState => {
  const raw = sessionStorage.getItem(UI_KEY);
  if (!raw) return defaultCatalogUi();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return defaultCatalogUi();
    const state = parsed as Partial<CatalogUiState>;
    const scrollY =
      typeof state.scrollY === "number" && Number.isFinite(state.scrollY) ? state.scrollY : lastCatalogScrollY;
    if (!catalogScrollReady) {
      lastCatalogScrollY = scrollY;
      catalogScrollReady = true;
    }
    return {
      query: typeof state.query === "string" ? state.query : "",
      classFilter: typeof state.classFilter === "string" ? state.classFilter : "",
      scrollY: lastCatalogScrollY,
      sort: isCatalogSort(state.sort) ? state.sort : "name",
      filters: readFilters(state.filters),
    };
  } catch {
    return defaultCatalogUi();
  }
};

export const saveCatalogUi = (state: CatalogUiState): void => {
  lastCatalogScrollY = state.scrollY;
  catalogScrollReady = true;
  sessionStorage.setItem(UI_KEY, JSON.stringify(state));
};

export const rememberCatalogScroll = (): void => {
  lastCatalogScrollY = window.scrollY;
  catalogScrollReady = true;
  const current = loadCatalogUi();
  sessionStorage.setItem(UI_KEY, JSON.stringify({ ...current, scrollY: lastCatalogScrollY }));
};

export const getCatalogScroll = (): number => {
  if (!catalogScrollReady) loadCatalogUi();
  return lastCatalogScrollY;
};

export const hasActiveCatalogFilters = (filters: CatalogFilters): boolean => {
  return Object.values(filters).some((value) => value !== "");
};
