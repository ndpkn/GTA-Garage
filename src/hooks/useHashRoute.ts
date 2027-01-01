import { useSyncExternalStore } from "react";
import { readRoute } from "../app/hash-route";
import type { Route } from "../types";

let cachedHash = "";
let cachedRoute: Route = { name: "garage" };
let hasCache = false;

const subscribe = (onStoreChange: () => void): (() => void) => {
  window.addEventListener("hashchange", onStoreChange);
  return () => window.removeEventListener("hashchange", onStoreChange);
};

const getSnapshot = (): Route => {
  const hash = window.location.hash;
  if (!hasCache || hash !== cachedHash) {
    cachedHash = hash;
    cachedRoute = readRoute(hash);
    hasCache = true;
  }
  return cachedRoute;
};

const getServerSnapshot = (): Route => {
  return { name: "garage" };
};

export const useHashRoute = (): Route => {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};
