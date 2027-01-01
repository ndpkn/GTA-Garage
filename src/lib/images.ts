import imageJson from "../data/vehicle-images.json";

export type VehicleImage = {
  src: string;
  page: string;
  file: string;
};

type VehicleImageDocument = {
  generatedFrom: {
    name: string;
    url: string;
    note: string;
  };
  images: Record<string, VehicleImage>;
};

const imageDocument = imageJson as VehicleImageDocument;

export const getVehicleImage = (catalogId: string): VehicleImage | null => {
  return imageDocument.images[catalogId] ?? null;
};
