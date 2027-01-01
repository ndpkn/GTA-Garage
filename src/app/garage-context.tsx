import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { deletePhoto } from "../lib/photos";
import { loadCars, loadProfile, saveCars, saveProfile } from "../lib/storage";
import type { GarageCar, Profile } from "../types";
import { navigate } from "./hash-route";

export type GarageContextValue = {
  cars: GarageCar[];
  profile: Profile;
  upsertCar: (car: GarageCar) => void;
  removeCar: (id: string) => void;
  setProfile: (profile: Profile) => void;
};

export const GarageContext = createContext<GarageContextValue | null>(null);

export const GarageProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState(loadProfile);
  const [cars, setCars] = useState(loadCars);

  useEffect(() => {
    saveCars(cars);
  }, [cars]);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  const upsertCar = useCallback((car: GarageCar) => {
    setCars((current) => {
      const index = current.findIndex((item) => item.id === car.id);
      if (index === -1) return [car, ...current];
      const next = current.slice();
      next[index] = car;
      return next;
    });
  }, []);

  const removeCar = useCallback((id: string) => {
    setCars((current) => current.filter((car) => car.id !== id));
    deletePhoto(id).catch(() => {});
    navigate("#/");
  }, []);

  const value = useMemo(
    () => ({ cars, profile, upsertCar, removeCar, setProfile }),
    [cars, profile, upsertCar, removeCar],
  );

  return <GarageContext value={value}>{children}</GarageContext>;
};

export const useGarage = (): GarageContextValue => {
  const garage = use(GarageContext);
  if (!garage) {
    throw new Error("GarageContext is missing");
  }
  return garage;
};
