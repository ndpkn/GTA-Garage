import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useGtaTown } from "../app/gtatown-context";
import { Field } from "../components/Field";
import { TownStatus } from "../components/TownStatus";
import { VehicleList } from "../components/VehicleList";
import { catalogClasses, catalogManufacturers, catalogMeta, searchVehicles } from "../lib/catalog";
import { catalogSeatOptions, catalogViews, filterCatalogViews, sortCatalogViews } from "../lib/catalog-filter";
import {
  emptyCatalogFilters,
  getCatalogScroll,
  hasActiveCatalogFilters,
  loadCatalogUi,
  loadCatalogView,
  rememberCatalogScroll,
  saveCatalogUi,
  saveCatalogView,
  type CatalogFilters,
  type CatalogSort,
  type CatalogViewMode,
} from "../lib/catalog-ui";
import type { Vehicle } from "../types";

const classes = catalogClasses();
const manufacturers = catalogManufacturers();

const catalogSubtitle = (vehicle: Vehicle): string => {
  return vehicle.manufacturer || "производитель не указан";
};

const CardsIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z" />
  </svg>
);

const ListIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" />
  </svg>
);

const SortIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M4 6h10v2H4V6zm0 5h7v2H4v-2zm0 5h4v2H4v-2zm12-1.5 3 3 3-3h-2V8h-2v6.5h-2z" />
  </svg>
);

const FilterIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M4 5h16l-6 7.2V19l-4 2v-8.8L4 5z" />
  </svg>
);

const CatalogPage = () => {
  const restored = useRef(loadCatalogUi());
  const { byCatalogId } = useGtaTown();
  const [query, setQuery] = useState(restored.current.query);
  const [classFilter, setClassFilter] = useState(restored.current.classFilter);
  const [sort, setSort] = useState<CatalogSort>(restored.current.sort);
  const [filters, setFilters] = useState<CatalogFilters>(restored.current.filters);
  const [view, setView] = useState<CatalogViewMode>(loadCatalogView);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const allViews = useMemo(() => catalogViews(searchVehicles(""), byCatalogId), [byCatalogId]);
  const seatOptions = useMemo(() => catalogSeatOptions(allViews), [allViews]);

  const results = useMemo(() => {
    const found = catalogViews(searchVehicles(deferredQuery), byCatalogId);
    const filtered = filterCatalogViews(found, classFilter, filters);
    return sortCatalogViews(filtered, sort).map((item) => item.vehicle);
  }, [byCatalogId, classFilter, deferredQuery, filters, sort]);

  useEffect(() => {
    saveCatalogUi({ query, classFilter, scrollY: getCatalogScroll(), sort, filters });
  }, [classFilter, filters, query, sort]);

  useEffect(() => {
    const restore = () => window.scrollTo(0, getCatalogScroll());
    const frame = window.requestAnimationFrame(() => {
      restore();
      window.requestAnimationFrame(restore);
    });
    const onScroll = () => rememberCatalogScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const changeView = (next: CatalogViewMode) => {
    setView(next);
    saveCatalogView(next);
  };

  const updateFilter = <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }));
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

      <div className="catalog-toolbar" role="toolbar" aria-label="Вид, сортировка и фильтры">
        <button
          className={view === "cards" ? "icon-btn active" : "icon-btn"}
          type="button"
          onClick={() => changeView("cards")}
          aria-label="Карточки"
          aria-pressed={view === "cards"}
        >
          <CardsIcon />
        </button>
        <button
          className={view === "list" ? "icon-btn active" : "icon-btn"}
          type="button"
          onClick={() => changeView("list")}
          aria-label="Список"
          aria-pressed={view === "list"}
        >
          <ListIcon />
        </button>
        <button
          className={sortOpen || sort !== "name" ? "icon-btn active" : "icon-btn"}
          type="button"
          onClick={() => {
            setSortOpen((open) => !open);
            setFilterOpen(false);
          }}
          aria-label="Сортировка"
          aria-expanded={sortOpen}
        >
          <SortIcon />
        </button>
        <button
          className={filterOpen || hasActiveCatalogFilters(filters) ? "icon-btn active" : "icon-btn"}
          type="button"
          onClick={() => {
            setFilterOpen((open) => !open);
            setSortOpen(false);
          }}
          aria-label="Фильтры"
          aria-expanded={filterOpen}
        >
          <FilterIcon />
        </button>
      </div>

      {sortOpen ? (
        <div className="filter-panel" role="group" aria-label="Сортировка каталога">
          {(
            [
              ["name", "По названию"],
              ["speed", "По скорости"],
              ["price", "По цене"],
              ["class", "По классу"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              className={sort === value ? "tag active" : "tag"}
              type="button"
              onClick={() => setSort(value)}
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}

      {filterOpen ? (
        <div className="filter-panel stack">
          <Field label="Производитель">
            <select value={filters.manufacturer} onChange={(event) => updateFilter("manufacturer", event.target.value)}>
              <option value="">Все</option>
              {manufacturers.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
          <div className="filter-range">
            <Field label="Скорость от">
              <input
                inputMode="decimal"
                value={filters.speedMin}
                onChange={(event) => updateFilter("speedMin", event.target.value)}
              />
            </Field>
            <Field label="Скорость до">
              <input
                inputMode="decimal"
                value={filters.speedMax}
                onChange={(event) => updateFilter("speedMax", event.target.value)}
              />
            </Field>
          </div>
          <Field label="Места">
            <select value={filters.seats} onChange={(event) => updateFilter("seats", event.target.value)}>
              <option value="">Все</option>
              {seatOptions.map((item) => (
                <option key={item} value={String(item)}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Привод">
            <select value={filters.drivetrain} onChange={(event) => updateFilter("drivetrain", event.target.value)}>
              <option value="">Все</option>
              <option value="AWD">полный</option>
              <option value="FWD">передний</option>
              <option value="RWD">задний</option>
            </select>
          </Field>
          <div className="filter-range">
            <Field label="Цена от">
              <input
                inputMode="decimal"
                value={filters.priceMin}
                onChange={(event) => updateFilter("priceMin", event.target.value)}
              />
            </Field>
            <Field label="Цена до">
              <input
                inputMode="decimal"
                value={filters.priceMax}
                onChange={(event) => updateFilter("priceMax", event.target.value)}
              />
            </Field>
          </div>
          <button className="ghost-btn" type="button" onClick={() => setFilters(emptyCatalogFilters())}>
            Сбросить фильтры
          </button>
        </div>
      ) : null}

      <div className="tag-row" role="group" aria-label="Фильтр по классу">
        <button
          className={classFilter ? "tag" : "tag active"}
          type="button"
          onClick={() => setClassFilter("")}
        >
          Все
        </button>
        {classes.map((item) => (
          <button
            key={item}
            className={classFilter === item ? "tag active" : "tag"}
            type="button"
            onClick={() => setClassFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <TownStatus />
      <VehicleList
        vehicles={results}
        subtitle={catalogSubtitle}
        layout={view}
        browse
        onBrowse={() => rememberCatalogScroll()}
      />
      {results.length === 0 ? <p className="empty">По этому фильтру машин нет.</p> : null}

      <aside className="hint catalog-credits">
        Скриншоты каталога взяты с{" "}
        <a href="https://gta.wiki/w/Vehicles_in_GTA_VI/images" target="_blank" rel="noreferrer">
          GTA 6 Wiki
        </a>{" "}
        и принадлежат Rockstar Games. Характеристики дополняются данными{" "}
        <a href="https://gtatown.com/licence/data" target="_blank" rel="noreferrer">
          GTA Town
        </a>
        , если они есть. Пустое поле показано как прочерк.
      </aside>
    </section>
  );
};

export default CatalogPage;
