import { useState } from "react";
import { parseOptionalNumber, sourcedNumber, drivetrainLabel, type VehicleView } from "../lib/vehicle-view";
import type { GarageStats, SourcedField, VehicleStats } from "../types";
import { CardCredits } from "./CardCredits";
import { Field } from "./Field";
import { StatRow } from "./StatRow";

type EditableStats = {
  stats: GarageStats;
  seats: SourcedField;
  tracker: SourcedField;
  sellValue: SourcedField;
  registerCost: SourcedField;
};

type VehicleStatsCardProps = {
  view: VehicleView;
  editable?: boolean;
  onSave?: (next: EditableStats) => Promise<void>;
};

const fieldValue = (field: SourcedField | undefined): string => {
  return field?.value == null ? "" : String(field.value);
};

const extraDraft = (view: VehicleView): GarageStats => {
  return {
    ...view.stats,
    topSpeedMph: sourcedNumber(view.topSpeedMph),
    drivetrain: view.drivetrain,
    price: sourcedNumber(view.price),
    realLife: view.realLife,
  };
};

const EditIcon = () => {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 17.25V20h2.75L17.8 8.94l-2.75-2.75L4 17.25zm15.7-10.2a1 1 0 0 0 0-1.41l-1.34-1.34a1 1 0 0 0-1.41 0l-1.13 1.13 2.75 2.75 1.13-1.13z"
      />
    </svg>
  );
};

export const VehicleStatsCard = ({ view, editable = false, onSave }: VehicleStatsCardProps) => {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<EditableStats>({
    stats: extraDraft(view),
    seats: view.seats,
    tracker: view.tracker,
    sellValue: view.sellValue,
    registerCost: view.registerCost,
  });

  const startEdit = () => {
    setDraft({
      stats: extraDraft(view),
      seats: view.seats,
      tracker: view.tracker,
      sellValue: view.sellValue,
      registerCost: view.registerCost,
    });
    setError("");
    setEditing(true);
  };

  const updateStat = (key: keyof VehicleStats, raw: string) => {
    setDraft((current) => ({
      ...current,
      stats: { ...current.stats, [key]: sourcedNumber(parseOptionalNumber(raw)) },
    }));
  };

  const updateField = (key: "seats" | "tracker" | "sellValue" | "registerCost", raw: string) => {
    setDraft((current) => ({
      ...current,
      [key]: sourcedNumber(parseOptionalNumber(raw)),
    }));
  };

  const save = async () => {
    if (!onSave) return;
    setSaving(true);
    try {
      await onSave(draft);
      setEditing(false);
      setError("");
    } catch {
      setError("Не получилось сохранить характеристики.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="stats-card">
      <div className="stats-card-head">
        <h3>Характеристики</h3>
        {editable && !editing ? (
          <button className="icon-btn" type="button" onClick={startEdit} aria-label="Редактировать характеристики">
            <EditIcon />
          </button>
        ) : null}
      </div>
      {view.summary ? <p className="hint">{view.summary}</p> : null}

      {editing ? (
        <div className="stats-edit">
          <Field label="Скорость">
            <input inputMode="decimal" value={fieldValue(draft.stats.speed)} onChange={(event) => updateStat("speed", event.target.value)} />
          </Field>
          <Field label="Разгон">
            <input inputMode="decimal" value={fieldValue(draft.stats.acceleration)} onChange={(event) => updateStat("acceleration", event.target.value)} />
          </Field>
          <Field label="Асфальт">
            <input inputMode="decimal" value={fieldValue(draft.stats.handling)} onChange={(event) => updateStat("handling", event.target.value)} />
          </Field>
          <Field label="Бездорожье">
            <input inputMode="decimal" value={fieldValue(draft.stats.offroad)} onChange={(event) => updateStat("offroad", event.target.value)} />
          </Field>
          <Field label="Прочность">
            <input inputMode="decimal" value={fieldValue(draft.stats.strength)} onChange={(event) => updateStat("strength", event.target.value)} />
          </Field>
          <Field label="Макс. скорость">
            <input
              inputMode="decimal"
              value={fieldValue(draft.stats.topSpeedMph)}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  stats: { ...current.stats, topSpeedMph: sourcedNumber(parseOptionalNumber(event.target.value)) },
                }))
              }
            />
          </Field>
          <Field label="Места">
            <input inputMode="decimal" value={fieldValue(draft.seats)} onChange={(event) => updateField("seats", event.target.value)} />
          </Field>
          <Field label="Привод">
            <select
              value={draft.stats.drivetrain ?? ""}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  stats: { ...current.stats, drivetrain: event.target.value || null },
                }))
              }
            >
              <option value="">-</option>
              <option value="AWD">полный</option>
              <option value="FWD">передний</option>
              <option value="RWD">задний</option>
            </select>
          </Field>
          <Field label="Цена">
            <input
              inputMode="decimal"
              value={fieldValue(draft.stats.price)}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  stats: { ...current.stats, price: sourcedNumber(parseOptionalNumber(event.target.value)) },
                }))
              }
            />
          </Field>
          <Field label="Прототип">
            <input
              value={draft.stats.realLife ?? ""}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  stats: { ...current.stats, realLife: event.target.value.trim() || null },
                }))
              }
            />
          </Field>
          <Field label="Трекер">
            <input inputMode="decimal" value={fieldValue(draft.tracker)} onChange={(event) => updateField("tracker", event.target.value)} />
          </Field>
          <Field label="Скупка">
            <input inputMode="decimal" value={fieldValue(draft.sellValue)} onChange={(event) => updateField("sellValue", event.target.value)} />
          </Field>
          <Field label="Регистрация">
            <input inputMode="decimal" value={fieldValue(draft.registerCost)} onChange={(event) => updateField("registerCost", event.target.value)} />
          </Field>
          <button className="primary-btn" type="button" onClick={() => save().catch(() => {})} disabled={saving}>
            Сохранить характеристики
          </button>
          <button className="ghost-btn" type="button" onClick={() => setEditing(false)}>
            Отмена
          </button>
          {error ? <p className="status">{error}</p> : null}
        </div>
      ) : (
        <>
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
        </>
      )}
      {view.townUsed && view.townUrl ? <CardCredits townUrl={view.townUrl} /> : null}
    </section>
  );
};

export type { EditableStats };
