import { useGtaTown } from "../app/gtatown-context";

export const TownStatus = () => {
  const { status } = useGtaTown();
  if (status === "loading") {
    return <p className="hint">Загружаю свежие характеристики GTA Town…</p>;
  }
  if (status === "stale") {
    return <p className="hint">Показаны сохранённые цифры GTA Town: обновить их сейчас не получилось.</p>;
  }
  if (status === "error") {
    return <p className="hint">Свежие данные GTA Town сейчас недоступны. На экране цифры локального каталога.</p>;
  }
  return null;
};
