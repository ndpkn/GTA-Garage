import { useMemo, useState } from "react";
import { catalogMeta, prefillFromVehicle, searchVehicles } from "../lib/catalog.js";

export default function CatalogPage({ onSave }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchVehicles(query), [query]);

  function addVehicle(vehicle) {
    const car = {
      id: crypto.randomUUID(),
      ...prefillFromVehicle(vehicle),
      addedAt: new Date().toISOString(),
    };
    onSave(car);
    window.location.hash = `#/car/${encodeURIComponent(car.id)}`;
  }

  return (
    <section className="stack">
      <label className="field">
        <span>Поиск по {catalogMeta.count} базовым моделям</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Модель, марка или класс"
        />
      </label>
      <p className="hint">
        Характеристики взяты из открытых источников. Пустое поле значит, что числа в этих источниках
        нет. Метка «не сверено» стоит, если цифра пришла из одного источника или источники расходятся.
      </p>
      <ul className="car-list">
        {results.map((vehicle) => (
          <li key={vehicle.id}>
            <button className="car-card" type="button" onClick={() => addVehicle(vehicle)}>
              <span className="car-class">{vehicle.classRu}</span>
              <strong>{vehicle.name}</strong>
              <span>
                {vehicle.manufacturer || "производитель не указан"}
                {vehicle.stats.speed.value != null ? ` · скорость ${vehicle.stats.speed.value}` : " · скорость не сверена"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
