import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  fetchMe,
  loginAccount,
  logoutAccount,
  probeApi,
  registerAccount,
  saveAccountName,
  type AuthUser,
} from "../lib/api";
import { deleteCloudCar, loadCloudCars, saveCloudCar } from "../lib/cloud-store";
import {
  addPhoto,
  deleteLocalPhoto,
  deletePhoto,
  listLocalPhotoIds,
  listLocalPhotos,
  setCoverPhoto,
} from "../lib/photos";
import { clearLocalGarage, loadCars, loadProfile, saveCars, saveProfile } from "../lib/storage";
import { setStoreMode } from "../lib/store-mode";
import type { GarageCar, Profile } from "../types";
import { navigate } from "./hash-route";

export type GarageContextValue = {
  cars: GarageCar[];
  profile: Profile;
  ready: boolean;
  apiAvailable: boolean;
  syncError: string;
  upsertCar: (car: GarageCar) => Promise<void>;
  removeCar: (id: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  saveName: (name: string) => Promise<void>;
  clearSyncError: () => void;
};

export const GarageContext = createContext<GarageContextValue | null>(null);

const profileFromUser = (user: AuthUser): Profile => ({
  name: user.name,
  email: user.email,
  signedIn: true,
});

const localSignedOut = (): Profile => {
  const stored = loadProfile();
  return { name: stored.name || "Денис", email: "", signedIn: false };
};

const messageOf = (error: unknown): string => {
  return error instanceof Error ? error.message : "Не получилось сохранить данные.";
};

const importLocalGarage = async (): Promise<void> => {
  const localCars = loadCars();
  if (localCars.length === 0) return;

  for (const car of localCars) {
    const photos = await listLocalPhotos(car.id);
    await saveCloudCar({ ...car, hasPhoto: photos.length > 0 || Boolean(car.hasPhoto) });
    let coverId = "";
    for (const photo of photos) {
      const saved = await addPhoto(car.id, photo.blob);
      if (photo.cover) coverId = saved.id;
    }
    if (coverId) await setCoverPhoto(car.id, coverId);
  }

  const leftover = await listLocalPhotoIds();
  await Promise.all(
    leftover.map((key) => {
      const carId = key.includes(":") ? key.slice(0, key.indexOf(":")) : key;
      return deleteLocalPhoto(carId);
    }),
  );
  clearLocalGarage();
};

export const GarageProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<Profile>(localSignedOut);
  const [cars, setCars] = useState<GarageCar[]>([]);
  const [ready, setReady] = useState(false);
  const [apiAvailable, setApiAvailable] = useState(false);
  const [syncError, setSyncError] = useState("");
  const [cloud, setCloud] = useState(false);

  const applyLocalGarage = useCallback(() => {
    setStoreMode("local");
    setCloud(false);
    setCars(loadCars());
    setProfile(localSignedOut());
  }, []);

  const applyCloudGarage = useCallback(async (user: AuthUser) => {
    setStoreMode("cloud");
    setCloud(true);
    setProfile(profileFromUser(user));
    await importLocalGarage();
    setCars(await loadCloudCars());
  }, []);

  useEffect(() => {
    let alive = true;

    const boot = async () => {
      const available = await probeApi();
      if (!alive) return;
      setApiAvailable(available);

      if (!available) {
        applyLocalGarage();
        setReady(true);
        return;
      }

      try {
        const user = await fetchMe();
        if (!alive) return;
        if (user) await applyCloudGarage(user);
        else applyLocalGarage();
      } catch (error) {
        if (!alive) return;
        applyLocalGarage();
        setSyncError(messageOf(error));
      } finally {
        if (alive) setReady(true);
      }
    };

    boot().catch((error: unknown) => {
      if (!alive) return;
      applyLocalGarage();
      setSyncError(messageOf(error));
      setReady(true);
    });

    return () => {
      alive = false;
    };
  }, [applyCloudGarage, applyLocalGarage]);

  useEffect(() => {
    if (!ready || cloud) return;
    saveCars(cars);
  }, [cars, cloud, ready]);

  useEffect(() => {
    if (!ready || cloud) return;
    saveProfile(profile);
  }, [cloud, profile, ready]);

  const persistCar = useCallback(
    async (car: GarageCar) => {
      if (cloud) await saveCloudCar(car);
    },
    [cloud],
  );

  const upsertCar = useCallback(
    async (car: GarageCar) => {
      setCars((current) => {
        const index = current.findIndex((item) => item.id === car.id);
        if (index === -1) return [car, ...current];
        const next = current.slice();
        next[index] = car;
        return next;
      });
      try {
        await persistCar(car);
        setSyncError("");
      } catch (error) {
        setSyncError(messageOf(error));
        throw error;
      }
    },
    [persistCar],
  );

  const removeCar = useCallback(
    async (id: string) => {
      try {
        if (cloud) await deleteCloudCar(id);
        else await deletePhoto(id);
        setCars((current) => current.filter((car) => car.id !== id));
        setSyncError("");
        navigate("#/");
      } catch (error) {
        setSyncError(messageOf(error));
      }
    },
    [cloud],
  );

  const register = useCallback(
    async (email: string, password: string, name: string) => {
      const user = await registerAccount(email, password, name);
      await applyCloudGarage(user);
      setSyncError("");
    },
    [applyCloudGarage],
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const user = await loginAccount(email, password);
      await applyCloudGarage(user);
      setSyncError("");
    },
    [applyCloudGarage],
  );

  const logout = useCallback(async () => {
    if (apiAvailable) await logoutAccount();
    applyLocalGarage();
    setSyncError("");
  }, [apiAvailable, applyLocalGarage]);

  const saveName = useCallback(
    async (name: string) => {
      const nextName = name.trim() || "Денис";
      if (cloud) {
        const user = await saveAccountName(nextName);
        setProfile(profileFromUser(user));
        return;
      }
      setProfile({ name: nextName, email: "", signedIn: true });
    },
    [cloud],
  );

  const value = useMemo(
    () => ({
      cars,
      profile,
      ready,
      apiAvailable,
      syncError,
      upsertCar,
      removeCar,
      register,
      login,
      logout,
      saveName,
      clearSyncError: () => setSyncError(""),
    }),
    [apiAvailable, cars, login, logout, profile, ready, register, removeCar, saveName, syncError, upsertCar],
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
