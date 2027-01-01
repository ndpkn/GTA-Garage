import type { ReactNode } from "react";
import { documentTitle, routeTitle } from "../app/hash-route";
import type { Profile, Route } from "../types";

type AppShellProps = {
  route: Route;
  profile: Profile;
  children: ReactNode;
};

export const AppShell = ({ route, profile, children }: AppShellProps) => {
  const garageActive = route.name === "garage" || route.name === "car";

  return (
    <div className="app-shell">
      <title>{documentTitle(route)}</title>
      <header className="topbar">
        <div>
          <p className="eyebrow">Leonida garage</p>
          <h1>{routeTitle(route)}</h1>
        </div>
        <a className="profile-chip" href="#/account">
          {profile.signedIn ? profile.name : "Войти"}
        </a>
      </header>

      <main className="screen">{children}</main>

      <nav className="tabbar" aria-label="Основное меню">
        <a className={garageActive ? "active" : ""} href="#/">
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
};
