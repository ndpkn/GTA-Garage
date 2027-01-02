import type { Route } from "../types";

export const readRoute = (hash = window.location.hash): Route => {
  const path = hash.replace(/^#/, "") || "/";
  const car = path.match(/^\/car\/(.+)$/);
  if (car) return { name: "car", id: decodeURIComponent(car[1]) };
  const catalogVehicle = path.match(/^\/catalog\/(.+)$/);
  if (catalogVehicle) return { name: "catalogVehicle", id: decodeURIComponent(catalogVehicle[1]) };
  if (path === "/scan") return { name: "scan" };
  if (path === "/catalog") return { name: "catalog" };
  if (path === "/account") return { name: "account" };
  return { name: "garage" };
};

export const navigate = (hash: string): void => {
  window.location.hash = hash;
};

export const carHash = (id: string): string => {
  return `#/car/${encodeURIComponent(id)}`;
};

export const catalogVehicleHash = (id: string): string => {
  return `#/catalog/${encodeURIComponent(id)}`;
};

export const routeTitle = (route: Route): string => {
  if (route.name === "scan") return "Скан";
  if (route.name === "catalog" || route.name === "catalogVehicle") return "Каталог";
  if (route.name === "account") return "Профиль";
  if (route.name === "car") return "Машина";
  return "Гараж";
};

export const documentTitle = (route: Route): string => {
  const title = routeTitle(route);
  return title === "Гараж" ? "GTA VI Garage" : `${title} · GTA VI Garage`;
};
