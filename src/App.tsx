import { useEffect, useRef } from "react";
import { GarageProvider, useGarage } from "./app/garage-context";
import { GtaTownProvider } from "./app/gtatown-context";
import { AppShell } from "./components/AppShell";
import { useHashRoute } from "./hooks/useHashRoute";
import AccountPage from "./pages/AccountPage";
import CarPage from "./pages/CarPage";
import CatalogPage from "./pages/CatalogPage";
import CatalogVehiclePage from "./pages/CatalogVehiclePage";
import GaragePage from "./pages/GaragePage";
import ScanPage from "./pages/ScanPage";

const AppRoutes = () => {
  const route = useHashRoute();
  const { profile } = useGarage();
  const previousRoute = useRef(route.name);

  useEffect(() => {
    const previous = previousRoute.current;
    previousRoute.current = route.name;
    if (route.name === "car" || route.name === "catalogVehicle") {
      window.scrollTo(0, 0);
      return;
    }
    if (route.name === "catalog" && previous === "catalogVehicle") {
      return;
    }
    if (route.name !== "catalog") {
      window.scrollTo(0, 0);
    }
  }, [route]);

  return (
    <AppShell route={route} profile={profile}>
      {route.name === "garage" && <GaragePage />}
      {route.name === "scan" && <ScanPage />}
      {route.name === "catalog" && <CatalogPage />}
      {route.name === "catalogVehicle" && <CatalogVehiclePage key={route.id} />}
      {route.name === "account" && <AccountPage />}
      {route.name === "car" && <CarPage key={route.id} />}
    </AppShell>
  );
};

const App = () => {
  return (
    <GarageProvider>
      <GtaTownProvider>
        <AppRoutes />
      </GtaTownProvider>
    </GarageProvider>
  );
};

export default App;
