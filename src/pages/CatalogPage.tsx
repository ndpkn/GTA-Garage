import { useDeferredValue, useMemo, useState } from "react";
import { carHash, navigate } from "../app/hash-route";
import { useGarage } from "../app/garage-context";
import { useGtaTown } from "../app/gtatown-context";
import { Field } from "../components/Field";
import { TownStatus } from "../components/TownStatus";
import { VehicleList } from "../components/VehicleList";
import { catalogMeta, searchVehicles } from "../lib/catalog";
import { createGarageCar } from "../lib/garage";
import { viewFromVehicle } from "../lib/vehicle-view";
import type { Vehicle } from "../types";

const CatalogPage = () => {
  const { upsertCar } = useGarage();
  const { byCatalogId } = useGtaTown();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => searchVehicles(deferredQuery), [deferredQuery]);

  const catalogSubtitle = (vehicle: Vehicle): string => {
    const manufacturer = vehicle.manufacturer || "производитель не указан";
    const speed = viewFromVehicle(vehicle, byCatalogId[vehicle.id]).stats.speed.value;
    return `${manufacturer} · ${speed != null ? `скорость ${speed}` : "скорость не сверена"}`;
  };

  const addVehicle = (vehicle: Vehicle) => {
    const car = createGarageCar(vehicle);
    upsertCar(car)
      .then(() => navigate(carHash(car.id)))
      .catch(() => {});
  };

  return (
    <section className="stack">
      <Field label={`Поиск по ${catalogMeta.count} базовым моделям`}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Модель, марка или класс"
        />
      </Field>
      <TownStatus />
      <p className="hint">
        Скриншоты каталога взяты с GTA 6 Wiki и принадлежат Rockstar Games. Характеристики на карточках
        дополняются данными GTA Town, если они есть. Пустое поле значит, что цифры нет.
      </p>
      <VehicleList vehicles={results} onPick={addVehicle} subtitle={catalogSubtitle} />
    </section>
  );
};

export default CatalogPage;
