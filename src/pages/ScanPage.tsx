import { useDeferredValue, useEffect, useState } from "react";
import { carHash, navigate } from "../app/hash-route";
import { useGarage } from "../app/garage-context";
import { Field } from "../components/Field";
import { TownStatus } from "../components/TownStatus";
import { VehicleList } from "../components/VehicleList";
import { useObjectUrl } from "../hooks/useObjectUrl";
import { matchFromText, searchVehicles } from "../lib/catalog";
import { compressImage } from "../lib/compress-image";
import { createGarageCar } from "../lib/garage";
import { preloadOcr, readScreenText } from "../lib/ocr";
import { savePhoto } from "../lib/photos";
import type { TextMatch, Vehicle } from "../types";

const ScanPage = () => {
  const { upsertCar } = useGarage();
  const [file, setFile] = useState<File | null>(null);
  const preview = useObjectUrl(file);
  const [status, setStatus] = useState("Снимите экран так, чтобы было видно название машины.");
  const [ocrText, setOcrText] = useState("");
  const [matches, setMatches] = useState<TextMatch[]>([]);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    preloadOcr().catch(() => {});
  }, []);

  const handleFile = async (nextFile: File | undefined) => {
    if (!nextFile) return;
    setFile(nextFile);
    setBusy(true);
    setStatus("Читаю текст с фотографии…");
    setMatches([]);
    try {
      const text = await readScreenText(nextFile);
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
  };

  const addVehicle = async (vehicle: Vehicle) => {
    const car = createGarageCar(vehicle);
    try {
      await upsertCar(car);
      if (file) {
        try {
          const photo = await compressImage(file);
          await savePhoto(car.id, photo);
          await upsertCar({ ...car, hasPhoto: true });
        } catch {
          setStatus("Машина сохранена, но фото записать не получилось.");
        }
      }
      navigate(carHash(car.id));
    } catch {
      setStatus("Не получилось сохранить машину. Проверьте сеть и попробуйте ещё раз.");
    }
  };

  const manual = deferredQuery.trim() ? searchVehicles(deferredQuery).slice(0, 8) : [];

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

      <TownStatus />

      {matches.length > 0 && (
        <VehicleList
          title="Совпадения по фото"
          vehicles={matches.map((item) => item.vehicle)}
          onPick={addVehicle}
        />
      )}

      <Field label="Если фото не помогло, найдите модель">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Например, Cheetah или Ganado"
        />
      </Field>
      {manual.length > 0 && <VehicleList title="Поиск по каталогу" vehicles={manual} onPick={addVehicle} />}
    </section>
  );
};

export default ScanPage;
