export type CatalogSource = {
  name: string;
  url: string;
  license: string;
};

export type SourcedField = {
  value: number | null;
  uncertain: boolean;
  sources: string[];
};

export type VehicleStats = {
  speed: SourcedField;
  acceleration: SourcedField;
  handling: SourcedField;
  offroad: SourcedField;
  strength: SourcedField;
};

export type GarageStats = VehicleStats & {
  topSpeedMph?: SourcedField;
  drivetrain?: string | null;
  price?: SourcedField;
  realLife?: string | null;
};

export type Vehicle = {
  id: string;
  name: string;
  model: string;
  manufacturer: string | null;
  manufacturerUncertain: boolean;
  year: number | null;
  class: string;
  classRu: string;
  aliases: string[];
  stats: VehicleStats;
  seats: SourcedField;
  tracker: SourcedField;
  sellValue: SourcedField;
  registerCost: SourcedField;
  sources: string[];
};

export type CatalogDocument = {
  generatedFrom: CatalogSource[];
  notes: string[];
  count: number;
  vehicles: Vehicle[];
};

export const CAR_CONDITIONS = ["сток", "после тюнинга", "битая", "на продажу"] as const;

export type CarCondition = (typeof CAR_CONDITIONS)[number];

export type GarageCar = {
  id: string;
  catalogId: string;
  name: string;
  manufacturer: string;
  manufacturerUncertain: boolean;
  model: string;
  year: number | null;
  classRu: string;
  nickname: string;
  plate: string;
  color: string;
  location: string;
  notes: string;
  condition: CarCondition;
  stats: GarageStats;
  seats: SourcedField;
  tracker: SourcedField;
  sellValue: SourcedField;
  registerCost: SourcedField;
  addedAt?: string;
  hasPhoto?: boolean;
};

export type GarageCarDraft = Omit<GarageCar, "id" | "addedAt">;

export type Profile = {
  name: string;
  signedIn: boolean;
  email: string;
};

export type TextMatch = {
  vehicle: Vehicle;
  score: number;
  matched: string;
};

export type Route =
  | { name: "garage" }
  | { name: "scan" }
  | { name: "catalog" }
  | { name: "catalogVehicle"; id: string }
  | { name: "account" }
  | { name: "car"; id: string };
