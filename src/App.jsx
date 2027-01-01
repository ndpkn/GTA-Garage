import { useEffect, useMemo, useState } from "react";
import { loadCars, loadProfile, saveCars, saveProfile } from "./lib/storage.js";
import AccountPage from "./pages/AccountPage.jsx";
import CarPage from "./pages/CarPage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import GaragePage from "./pages/GaragePage.jsx";
import ScanPage from "./pages/ScanPage.jsx";

function readRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  const car = hash.match(/^\/car\/(.+)$/);
  if (car) return { name: "car", id: decodeURIComponent(car[1]) };
  if (hash === "/scan") return { name: "scan" };
  if (hash === "/catalog") return { name: "catalog" };
  if (hash === "/account") return { name: "account" };
  return { name: "garage" };
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [profile, setProfile] = useState(loadProfile);
  const [cars, setCars] = useState(loadCars);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    saveCars(cars);
  }, [cars]);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  const title = useMemo(() => {
    if (route.name === "scan") return "Скан";
    if (route.name === "catalog") return "Каталог";
    if (route.name === "account") return "Профиль";
    if (route.name === "car") return "Машина";
    return "Гараж";
  }, [route.name]);

  function upsertCar(car) {
    setCars((current) => {
      const index = current.findIndex((item) => item.id === car.id);
      if (index === -1) return [car, ...current];
      const next = current.slice();
      next[index] = car;
      return next;
    });
  }

  function removeCar(id) {
    setCars((current) => current.filter((car) => car.id !== id));
    window.location.hash = "#/";
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Leonida garage</p>
          <h1>{title}</h1>
        </div>
        <a className="profile-chip" href="#/account">
          {profile.signedIn ? profile.name : "Войти"}
        </a>
      </header>

      <main className="screen">
        {route.name === "garage" && <GaragePage cars={cars} profile={profile} />}
        {route.name === "scan" && <ScanPage onSave={upsertCar} />}
        {route.name === "catalog" && <CatalogPage onSave={upsertCar} />}
        {route.name === "account" && (
          <AccountPage profile={profile} carCount={cars.length} onChange={setProfile} />
        )}
        {route.name === "car" && (
          <CarPage
            car={cars.find((item) => item.id === route.id)}
            onSave={upsertCar}
            onDelete={removeCar}
          />
        )}
      </main>

      <nav className="tabbar" aria-label="Основное меню">
        <a className={route.name === "garage" || route.name === "car" ? "active" : ""} href="#/">
          Гараж
        </a>
        <a className={route.name === "scan" ? "active scan-tab" : "scan-tab"} href="#/scan">
          Скан
        </a>
        <a className={route.name === "catalog" ? "active" : ""} href="#/catalog">
          Каталог
        </a>
        <a className={route.name === "account" ? "active" : ""} href="#/account">
          Профиль
        </a>
      </nav>
    </div>
  );
}
