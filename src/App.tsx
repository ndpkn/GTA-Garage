import { GarageProvider, useGarage } from "./app/garage-context";
import { GtaTownProvider } from "./app/gtatown-context";
import { AppShell } from "./components/AppShell";
import { useHashRoute } from "./hooks/useHashRoute";
import AccountPage from "./pages/AccountPage";
import CarPage from "./pages/CarPage";
import CatalogPage from "./pages/CatalogPage";
import GaragePage from "./pages/GaragePage";
import ScanPage from "./pages/ScanPage";

const AppRoutes = () => {
  const route = useHashRoute();
  const { profile } = useGarage();

  return (
    <AppShell route={route} profile={profile}>
      {route.name === "garage" && <GaragePage />}
      {route.name === "scan" && <ScanPage />}
      {route.name === "catalog" && <CatalogPage />}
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
