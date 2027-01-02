import type { ReactNode } from "react";
import { useGarage } from "../app/garage-context";
import { documentTitle, routeTitle } from "../app/hash-route";
import type { Profile, Route } from "../types";

type AppShellProps = {
  route: Route;
  profile: Profile;
  children: ReactNode;
};

export const AppShell = ({ route, profile, children }: AppShellProps) => {
  const garageActive = route.name === "garage" || route.name === "car";
  const catalogActive = route.name === "catalog" || route.name === "catalogVehicle";
  const { ready, syncError, clearSyncError } = useGarage();

  return (
    <div className="app-shell">
      <title>{documentTitle(route)}</title>
      <header className="topbar">
        <div>
          <p className="eyebrow">GTA VI Garage</p>
          <h1>{routeTitle(route)}</h1>
        </div>
        <a className="profile-chip" href="#/account">
          {profile.signedIn ? profile.name : "Войти"}
        </a>
      </header>

      {syncError ? (
        <p className="status sync-error" role="alert">
          {syncError}{" "}
          <button className="text-btn" type="button" onClick={clearSyncError}>
            Скрыть
          </button>
        </p>
      ) : null}

      <main className="screen">{ready ? children : <p className="empty">Загружаю гараж…</p>}</main>

      <nav className="tabbar" aria-label="Основное меню">
        <a className={garageActive ? "active" : ""} href="#/">
          Гараж
        </a>
        <a className={route.name === "scan" ? "active scan-tab" : "scan-tab"} href="#/scan">
          Скан
        </a>
        <a className={catalogActive ? "active" : ""} href="#/catalog">
          Каталог
        </a>
        <a className={route.name === "account" ? "active" : ""} href="#/account">
          Профиль
        </a>
      </nav>
    </div>
  );
};
