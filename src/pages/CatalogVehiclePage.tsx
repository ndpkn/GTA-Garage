import { useState } from "react";
import { carHash, navigate } from "../app/hash-route";
import { useGarage } from "../app/garage-context";
import { useGtaTown } from "../app/gtatown-context";
import { CardCredits } from "../components/CardCredits";
import { TownStatus } from "../components/TownStatus";
import { VehiclePhoto } from "../components/VehiclePhoto";
import { VehicleStatsCard } from "../components/VehicleStatsCard";
import { useHashRoute } from "../hooks/useHashRoute";
import { getVehicle } from "../lib/catalog";
import { createGarageCar } from "../lib/garage";
import { getVehicleImage } from "../lib/images";
import { viewFromVehicle } from "../lib/vehicle-view";

const CatalogVehiclePage = () => {
  const route = useHashRoute();
  const { cars, upsertCar } = useGarage();
  const { byCatalogId } = useGtaTown();
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const vehicle = route.name === "catalogVehicle" ? getVehicle(route.id) : null;
  const town = vehicle ? byCatalogId[vehicle.id] : undefined;
  const image = vehicle ? getVehicleImage(vehicle.id) : null;
  const view = vehicle ? viewFromVehicle(vehicle, town) : null;
  const owned = vehicle ? cars.find((car) => car.catalogId === vehicle.id) : undefined;

  const addToGarage = async () => {
    if (!vehicle) return;
    setAdding(true);
    try {
      const car = createGarageCar(vehicle, town);
      await upsertCar(car);
      setError("");
      navigate(carHash(car.id));
    } catch {
      setError("Не получилось добавить машину в гараж.");
    } finally {
      setAdding(false);
    }
  };

  if (!vehicle || !view) {
    return (
      <section className="stack">
        <p className="empty">Этой модели нет в каталоге.</p>
        <a href="#/catalog">Вернуться в каталог</a>
      </section>
    );
  }

  return (
    <section className="stack">
      <a className="back-link" href="#/catalog">
        Назад в каталог
      </a>
      <div className="hero-card car-hero">
        <VehiclePhoto src={image?.src} alt={vehicle.name} />
        <p className="eyebrow">{vehicle.classRu}</p>
        <h2>{vehicle.name}</h2>
        <p>
          {vehicle.manufacturer || "Производитель не сверен"}
          {vehicle.manufacturerUncertain ? " · не сверено" : ""}
        </p>
        <CardCredits imagePage={image?.page} townUrl={view.townUsed ? view.townUrl : null} />
      </div>

      <TownStatus />
      <VehicleStatsCard view={view} />

      {owned ? (
        <a className="primary-btn" href={carHash(owned.id)}>
          Открыть в гараже
        </a>
      ) : (
        <button className="primary-btn" type="button" onClick={() => addToGarage().catch(() => {})} disabled={adding}>
          Добавить в гараж
        </button>
      )}
      {error ? <p className="status">{error}</p> : null}
    </section>
  );
};

export default CatalogVehiclePage;
