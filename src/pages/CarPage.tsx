import { useActionState, useState } from "react";
import { useGarage } from "../app/garage-context";
import { useGtaTown } from "../app/gtatown-context";
import { CardCredits } from "../components/CardCredits";
import { Field } from "../components/Field";
import { StatRow } from "../components/StatRow";
import { SubmitButton } from "../components/SubmitButton";
import { TownStatus } from "../components/TownStatus";
import { useGaragePhoto } from "../hooks/useGaragePhoto";
import { useHashRoute } from "../hooks/useHashRoute";
import { getVehicle } from "../lib/catalog";
import { compressImage } from "../lib/compress-image";
import { getVehicleImage } from "../lib/images";
import { deletePhoto, savePhoto } from "../lib/photos";
import { drivetrainLabel, viewFromGarageCar } from "../lib/vehicle-view";
import { CAR_CONDITIONS, type CarCondition, type GarageCar } from "../types";

const isCarCondition = (value: string): value is CarCondition => {
  return (CAR_CONDITIONS as readonly string[]).includes(value);
};

const CarPage = () => {
  const route = useHashRoute();
  const { cars, upsertCar, removeCar } = useGarage();
  const { byCatalogId } = useGtaTown();
  const car = route.name === "car" ? cars.find((item) => item.id === route.id) : undefined;
  const [draft, setDraft] = useState<GarageCar | undefined>(car);
  const [saved, setSaved] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [photoRevision, setPhotoRevision] = useState(0);
  const photoUrl = useGaragePhoto(draft?.id, Boolean(draft?.hasPhoto), photoRevision);
  const stock = draft ? getVehicleImage(draft.catalogId) : null;
  const town = draft ? byCatalogId[draft.catalogId] : undefined;
  const catalog = draft ? getVehicle(draft.catalogId) : null;
  const view = draft ? viewFromGarageCar(draft, catalog, town) : null;

  const [, saveAction] = useActionState(async () => {
    if (!draft) return false;
    try {
      await upsertCar(draft);
      setSaved(true);
      return true;
    } catch {
      setSaved(false);
      return false;
    }
  }, false);

  const update = <K extends keyof GarageCar>(field: K, value: GarageCar[K]) => {
    setDraft((current) => (current ? { ...current, [field]: value } : current));
    setSaved(false);
  };

  const replacePhoto = async (file: File | undefined) => {
    if (!draft || !file) return;
    try {
      const photo = await compressImage(file);
      await savePhoto(draft.id, photo);
      const next = { ...draft, hasPhoto: true };
      setDraft(next);
      await upsertCar(next);
      setPhotoRevision((value) => value + 1);
      setPhotoError("");
    } catch {
      setPhotoError("Не получилось сохранить фото.");
    }
  };

  const clearPhoto = async () => {
    if (!draft) return;
    try {
      await deletePhoto(draft.id);
      const next = { ...draft, hasPhoto: false };
      setDraft(next);
      await upsertCar(next);
      setPhotoRevision((value) => value + 1);
      setPhotoError("");
    } catch {
      setPhotoError("Не получилось убрать фото.");
    }
  };

  if (!car || !draft || !view) {
    return (
      <section className="stack">
        <p className="empty">Этой машины нет в гараже.</p>
        <a href="#/">Вернуться в гараж</a>
      </section>
    );
  }

  const heroSrc = photoUrl || stock?.src || "";

  return (
    <form className="stack" action={saveAction}>
      <div className="hero-card car-hero">
        {heroSrc ? <img src={heroSrc} alt={draft.nickname || draft.name} /> : <div className="car-hero-fallback">{draft.classRu}</div>}
        <p className="eyebrow">{draft.classRu}</p>
        <h2>{draft.name}</h2>
        <p>
          {draft.manufacturer || "Производитель не сверен"}
          {draft.manufacturerUncertain ? " · не сверено" : ""}
        </p>
        {photoUrl ? (
          view.townUsed ? <CardCredits townUrl={view.townUrl} /> : null
        ) : (
          <CardCredits imagePage={stock?.page} townUrl={view.townUsed ? view.townUrl : null} />
        )}
      </div>

      <Field label="Фото машины">
        <input type="file" accept="image/*" onChange={(event) => replacePhoto(event.target.files?.[0])} />
      </Field>
      {draft.hasPhoto ? (
        <button className="ghost-btn" type="button" onClick={clearPhoto}>
          Убрать фото
        </button>
      ) : (
        <p className="hint">Загрузите снимок своей машины, чтобы в гараже были видны цвет и обвесы.</p>
      )}
      {photoError ? <p className="status">{photoError}</p> : null}

      <Field label="Название в гараже">
        <input value={draft.nickname} onChange={(event) => update("nickname", event.target.value)} />
      </Field>
      <Field label="Номер">
        <input value={draft.plate} onChange={(event) => update("plate", event.target.value)} />
      </Field>
      <Field label="Цвет">
        <input value={draft.color} onChange={(event) => update("color", event.target.value)} />
      </Field>
      <Field label="Где стоит">
        <input value={draft.location} onChange={(event) => update("location", event.target.value)} />
      </Field>
      <Field label="Состояние">
        <select
          value={draft.condition}
          onChange={(event) => {
            if (isCarCondition(event.target.value)) update("condition", event.target.value);
          }}
        >
          {CAR_CONDITIONS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </Field>
      <Field label="Заметки">
        <textarea value={draft.notes} onChange={(event) => update("notes", event.target.value)} rows={3} />
      </Field>

      <TownStatus />
      <section className="stats-card">
        <h3>Характеристики</h3>
        {view.summary ? <p className="hint">{view.summary}</p> : null}
        <StatRow label="Скорость" field={view.stats.speed} />
        <StatRow label="Разгон" field={view.stats.acceleration} />
        <StatRow label="Асфальт" field={view.stats.handling} />
        <StatRow label="Бездорожье" field={view.stats.offroad} />
        <StatRow label="Прочность" field={view.stats.strength} />
        <StatRow label="Макс. скорость" text={view.topSpeedMph != null ? `${view.topSpeedMph} mph` : null} />
        <StatRow label="Места" field={view.seats} />
        <StatRow label="Привод" text={drivetrainLabel(view.drivetrain)} />
        <StatRow
          label="Цена"
          field={view.price != null ? { value: view.price, uncertain: false, sources: ["GTA Town"] } : undefined}
          money
        />
        <StatRow label="Прототип" text={view.realLife} />
        <StatRow label="Трекер" field={view.tracker} />
        <StatRow label="Скупка" field={view.sellValue} money />
        <StatRow label="Регистрация" field={view.registerCost} money />
        {view.townUsed && view.townUrl ? <CardCredits townUrl={view.townUrl} /> : null}
      </section>

      <SubmitButton>Сохранить</SubmitButton>
      {saved ? <p className="status">Сохранено в гараже.</p> : null}
      <button className="ghost-btn" type="button" onClick={() => removeCar(car.id)}>
        Убрать из гаража
      </button>
    </form>
  );
};

export default CarPage;
