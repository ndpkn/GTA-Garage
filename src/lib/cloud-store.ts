import type { GarageCar } from "../types";
import { ApiError, apiFetch, apiJson } from "./api";

export type GaragePhotoMeta = {
  id: string;
  cover: boolean;
  sortOrder: number;
};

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

export const listCloudPhotos = async (carId: string): Promise<GaragePhotoMeta[]> => {
  const data = await apiJson<{ photos: GaragePhotoMeta[] }>(`/api/garage/${encodeURIComponent(carId)}/photos`);
  return Array.isArray(data.photos) ? data.photos : [];
};

export const addCloudPhoto = async (carId: string, photo: Blob): Promise<GaragePhotoMeta> => {
  const data = await apiJson<{ photo: GaragePhotoMeta }>(`/api/garage/${encodeURIComponent(carId)}/photos`, {
    method: "POST",
    headers: { "content-type": "image/jpeg" },
    body: photo,
  });
  return data.photo;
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

export const loadCloudPhotoById = async (carId: string, photoId: string): Promise<Blob | null> => {
  try {
    const response = await apiFetch(
      `/api/photos/${encodeURIComponent(carId)}/${encodeURIComponent(photoId)}`,
    );
    return await response.blob();
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
};

export const setCloudCoverPhoto = async (carId: string, photoId: string): Promise<void> => {
  await apiJson(`/api/garage/${encodeURIComponent(carId)}/photos/${encodeURIComponent(photoId)}`, {
    method: "PATCH",
  });
};

export const deleteCloudPhotoById = async (carId: string, photoId: string): Promise<void> => {
  await apiJson(`/api/garage/${encodeURIComponent(carId)}/photos/${encodeURIComponent(photoId)}`, {
    method: "DELETE",
  });
};

export const deleteCloudPhoto = async (carId: string): Promise<void> => {
  await apiJson(`/api/photos/${encodeURIComponent(carId)}`, { method: "DELETE" });
};
