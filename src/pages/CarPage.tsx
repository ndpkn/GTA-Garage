import { useActionState, useState } from "react";
import { useGarage } from "../app/garage-context";
import { useGtaTown } from "../app/gtatown-context";
import { CardCredits } from "../components/CardCredits";
import { Field } from "../components/Field";
import { PhotoGallery } from "../components/PhotoGallery";
import { SubmitButton } from "../components/SubmitButton";
import { TownStatus } from "../components/TownStatus";
import { VehicleStatsCard, type EditableStats } from "../components/VehicleStatsCard";
import { useGaragePhoto } from "../hooks/useGaragePhoto";
import { useHashRoute } from "../hooks/useHashRoute";
import { getVehicle } from "../lib/catalog";
import { getVehicleImage } from "../lib/images";
import { viewFromGarageCar } from "../lib/vehicle-view";
import type { GarageCar } from "../types";

const CarPage = () => {
  const route = useHashRoute();
  const { cars, upsertCar, removeCar } = useGarage();
  const { byCatalogId } = useGtaTown();
  const car = route.name === "car" ? cars.find((item) => item.id === route.id) : undefined;
  const [draft, setDraft] = useState<GarageCar | undefined>(car);
  const [saved, setSaved] = useState(false);
  const stock = draft ? getVehicleImage(draft.catalogId) : null;
  const town = draft ? byCatalogId[draft.catalogId] : undefined;
  const catalog = draft ? getVehicle(draft.catalogId) : null;
  const view = draft ? viewFromGarageCar(draft, catalog, town) : null;
  const initialSrc = useGaragePhoto(draft?.id, Boolean(draft?.hasPhoto));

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

  const saveStats = async (next: EditableStats) => {
    if (!draft) return;
    const updated = { ...draft, ...next };
    setDraft(updated);
    await upsertCar(updated);
    setSaved(true);
  };

  const saveHasPhoto = async (hasPhoto: boolean) => {
    if (!draft) return;
    const next = { ...draft, hasPhoto };
    setDraft(next);
    await upsertCar(next);
  };

  if (!car || !draft || !view) {
    return (
      <section className="stack">
        <p className="empty">Этой машины нет в гараже.</p>
        <a href="#/">Вернуться в гараж</a>
      </section>
    );
  }

  return (
    <section className="stack">
      <div className="hero-card car-hero">
        <PhotoGallery
          carId={draft.id}
          fallbackSrc={stock?.src}
          alt={draft.nickname || draft.name}
          hasPhoto={Boolean(draft.hasPhoto)}
          initialSrc={initialSrc}
          onHasPhotoChange={saveHasPhoto}
        />
        <p className="eyebrow">{draft.classRu}</p>
        <h2>{draft.name}</h2>
        <p>
          {draft.manufacturer || "Производитель не сверен"}
          {draft.manufacturerUncertain ? " · не сверено" : ""}
        </p>
        {draft.hasPhoto ? (
          view.townUsed ? <CardCredits townUrl={view.townUrl} /> : null
        ) : (
          <CardCredits imagePage={stock?.page} townUrl={view.townUsed ? view.townUrl : null} />
        )}
      </div>

      <TownStatus />
      <VehicleStatsCard view={view} editable onSave={saveStats} />

      <form className="stack" action={saveAction}>
        <Field label="Название в гараже">
          <input value={draft.nickname} onChange={(event) => update("nickname", event.target.value)} />
        </Field>
        <Field label="Заметки">
          <textarea value={draft.notes} onChange={(event) => update("notes", event.target.value)} rows={3} />
        </Field>

        <SubmitButton>Сохранить</SubmitButton>
        {saved ? <p className="status">Сохранено в гараже.</p> : null}
      </form>

      <button className="ghost-btn" type="button" onClick={() => removeCar(car.id)}>
        Убрать из гаража
      </button>
    </section>
  );
};

export default CarPage;
