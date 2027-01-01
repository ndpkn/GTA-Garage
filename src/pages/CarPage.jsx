import { useEffect, useState } from "react";

const CONDITIONS = ["сток", "после тюнинга", "битая", "на продажу"];

export default function CarPage({ car, onSave, onDelete }) {
  const [draft, setDraft] = useState(car);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setDraft(car);
  }, [car]);

  if (!car || !draft) {
    return (
      <section className="stack">
        <p className="empty">Этой машины нет в гараже.</p>
        <a href="#/">Вернуться в гараж</a>
      </section>
    );
  }

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    onSave(draft);
    setSaved(true);
  }

  return (
    <form className="stack" onSubmit={submit}>
      <div className="hero-card">
        <p className="eyebrow">{draft.classRu}</p>
        <h2>{draft.name}</h2>
        <p>
          {draft.manufacturer || "Производитель не сверен"}
          {draft.manufacturerUncertain ? " · не сверено" : ""}
        </p>
      </div>

      <label className="field">
        <span>Название в гараже</span>
        <input value={draft.nickname} onChange={(event) => update("nickname", event.target.value)} />
      </label>
      <label className="field">
        <span>Номер</span>
        <input value={draft.plate} onChange={(event) => update("plate", event.target.value)} />
      </label>
      <label className="field">
        <span>Цвет</span>
        <input value={draft.color} onChange={(event) => update("color", event.target.value)} />
      </label>
      <label className="field">
        <span>Где стоит</span>
        <input value={draft.location} onChange={(event) => update("location", event.target.value)} />
      </label>
      <label className="field">
        <span>Состояние</span>
        <select value={draft.condition} onChange={(event) => update("condition", event.target.value)}>
          {CONDITIONS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Заметки</span>
        <textarea value={draft.notes} onChange={(event) => update("notes", event.target.value)} rows={3} />
      </label>

      <section className="stats-card">
        <h3>Данные каталога</h3>
        <Stat label="Скорость" field={draft.stats?.speed} />
        <Stat label="Разгон" field={draft.stats?.acceleration} />
        <Stat label="Асфальт" field={draft.stats?.handling} />
        <Stat label="Бездорожье" field={draft.stats?.offroad} />
        <Stat label="Прочность" field={draft.stats?.strength} />
        <Stat label="Места" field={draft.seats} />
        <Stat label="Трекер" field={draft.tracker} />
        <Stat label="Скупка" field={draft.sellValue} money />
        <Stat label="Регистрация" field={draft.registerCost} money />
      </section>

      <button className="primary-btn" type="submit">
        Сохранить
      </button>
      {saved ? <p className="status">Сохранено в гараже этого устройства.</p> : null}
      <button className="ghost-btn" type="button" onClick={() => onDelete(car.id)}>
        Убрать из гаража
      </button>
    </form>
  );
}

function Stat({ label, field, money = false }) {
  const value = field?.value;
  const text =
    value == null || value === ""
      ? "нет в открытых источниках"
      : money
        ? `$${Number(value).toLocaleString("ru-RU")}`
        : String(value);
  return (
    <p className="stat-row">
      <span>{label}</span>
      <strong>
        {text}
        {field?.uncertain && value != null ? " · не сверено" : ""}
      </strong>
    </p>
  );
}
