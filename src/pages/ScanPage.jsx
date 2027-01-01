import { useState } from "react";
import { matchFromText, prefillFromVehicle, searchVehicles } from "../lib/catalog.js";
import { readScreenText } from "../lib/ocr.js";

export default function ScanPage({ onSave }) {
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("Снимите экран так, чтобы было видно название машины.");
  const [ocrText, setOcrText] = useState("");
  const [matches, setMatches] = useState([]);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setBusy(true);
    setStatus("Читаю текст с фотографии…");
    setMatches([]);
    try {
      const text = await readScreenText(file);
      setOcrText(text);
      const found = matchFromText(text);
      setMatches(found);
      setStatus(
        found.length
          ? "Нашёл совпадения по тексту на фото. Выберите модель."
          : "Название на фото не прочиталось. Найдите модель вручную.",
      );
    } catch {
      setStatus("Не получилось прочитать фото. Можно выбрать модель из каталога.");
    } finally {
      setBusy(false);
    }
  }

  function addVehicle(vehicle) {
    const car = {
      id: crypto.randomUUID(),
      ...prefillFromVehicle(vehicle),
      addedAt: new Date().toISOString(),
    };
    onSave(car);
    window.location.hash = `#/car/${encodeURIComponent(car.id)}`;
  }

  const manual = query.trim() ? searchVehicles(query).slice(0, 8) : [];

  return (
    <section className="stack">
      <div className="hero-card">
        <p className="eyebrow">Фото экрана</p>
        <h2>Наведите камеру на ТВ или монитор</h2>
        <p>
          Совпадение идёт по названию, которое видно на кадре: скан WAiNK, подпись модели или меню.
          По одному силуэту без текста модель не определяется.
        </p>
      </div>

      <label className="dropzone">
        {preview ? <img src={preview} alt="Снимок экрана" /> : <span>Открыть камеру или выбрать фото</span>}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />
      </label>

      <p className="status" role="status">
        {busy ? "Идёт распознавание…" : status}
      </p>
      {ocrText ? (
        <details className="ocr-box">
          <summary>Распознанный текст</summary>
          <pre>{ocrText}</pre>
        </details>
      ) : null}

      {matches.length > 0 && (
        <MatchList title="Совпадения по фото" items={matches.map((item) => item.vehicle)} onPick={addVehicle} />
      )}

      <label className="field">
        <span>Если фото не помогло, найдите модель</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Например, Cheetah или Ganado"
        />
      </label>
      {manual.length > 0 && <MatchList title="Поиск по каталогу" items={manual} onPick={addVehicle} />}
    </section>
  );
}

function MatchList({ title, items, onPick }) {
  return (
    <div className="stack">
      <h3>{title}</h3>
      <ul className="car-list">
        {items.map((vehicle) => (
          <li key={vehicle.id}>
            <button className="car-card" type="button" onClick={() => onPick(vehicle)}>
              <span className="car-class">{vehicle.classRu}</span>
              <strong>{vehicle.name}</strong>
              <span>{vehicle.manufacturer || "производитель не сверен"}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
