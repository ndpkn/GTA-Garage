import type { GarageCar } from "../types";
import { ApiError, apiFetch, apiJson } from "./api";

export const loadCloudCars = async (): Promise<GarageCar[]> => {
  const data = await apiJson<{ cars: GarageCar[] }>("/api/garage");
  return Array.isArray(data.cars) ? data.cars : [];
};

export const saveCloudCar = async (car: GarageCar): Promise<void> => {
  await apiJson(`/api/garage/${encodeURIComponent(car.id)}`, {
    method: "PUT",
    body: JSON.stringify(car),
  });
};

export const deleteCloudCar = async (carId: string): Promise<void> => {
  await apiJson(`/api/garage/${encodeURIComponent(carId)}`, { method: "DELETE" });
};

export const saveCloudPhoto = async (carId: string, photo: Blob): Promise<void> => {
  await apiFetch(`/api/photos/${encodeURIComponent(carId)}`, {
    method: "PUT",
    headers: { "content-type": "image/jpeg" },
    body: photo,
  });
};

export const loadCloudPhoto = async (carId: string): Promise<Blob | null> => {
  try {
    const response = await apiFetch(`/api/photos/${encodeURIComponent(carId)}`);
    return await response.blob();
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
};

export const deleteCloudPhoto = async (carId: string): Promise<void> => {
  await apiJson(`/api/photos/${encodeURIComponent(carId)}`, { method: "DELETE" });
};
