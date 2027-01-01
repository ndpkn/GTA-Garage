import { useGarage } from "../app/garage-context";
import { useGtaTown } from "../app/gtatown-context";
import { GarageCarCard } from "../components/GarageCarCard";
import { TownStatus } from "../components/TownStatus";
import { viewFromGarageCar } from "../lib/vehicle-view";
import { getVehicle } from "../lib/catalog";

const GaragePage = () => {
  const { cars, profile } = useGarage();
  const { byCatalogId } = useGtaTown();

  return (
    <section className="stack">
      <div className="hero-card">
        <p className="eyebrow">{profile.signedIn ? `Гараж ${profile.name}` : "Локальный гараж"}</p>
        <h2>{cars.length ? `${cars.length} в коллекции` : "Пока пусто"}</h2>
        <p>
          Сфотографируйте машину на экране. Если на кадре видно название модели, приложение найдёт её
          в каталоге GTA 6 и предложит добавить в гараж.
        </p>
        <a className="primary-btn" href="#/scan">
          Сканировать экран
        </a>
      </div>

      {cars.length === 0 ? (
        <p className="empty">Добавьте первую машину сканом или из каталога.</p>
      ) : (
        <>
          <TownStatus />
          <ul className="car-list">
            {cars.map((car) => {
              const town = byCatalogId[car.catalogId];
              const view = viewFromGarageCar(car, getVehicle(car.catalogId), town);
              return (
                <li key={car.id}>
                  <GarageCarCard car={car} townUrl={view.townUsed ? view.townUrl : null} />
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
};

export default GaragePage;
