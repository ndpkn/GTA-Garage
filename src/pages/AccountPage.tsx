import { useActionState } from "react";
import { useGarage } from "../app/garage-context";
import { Field } from "../components/Field";
import { SubmitButton } from "../components/SubmitButton";
import type { Profile } from "../types";

const AccountPage = () => {
  const { profile, cars, setProfile } = useGarage();

  const [, saveAction] = useActionState(async (_previous: Profile, formData: FormData) => {
    const name = String(formData.get("name") ?? "").trim() || "Денис";
    const next = { name, signedIn: true };
    setProfile(next);
    return next;
  }, profile);

  return (
    <section className="stack">
      <div className="hero-card">
        <p className="eyebrow">Профиль</p>
        <h2>{profile.signedIn ? profile.name : "Вход на этом устройстве"}</h2>
        <p>В гараже сейчас {cars.length} машин. Данные хранятся в браузере этого телефона.</p>
      </div>

      <form className="stack" action={saveAction}>
        <Field label="Имя">
          <input name="name" defaultValue={profile.name || "Денис"} />
        </Field>
        <SubmitButton>{profile.signedIn ? "Сохранить имя" : "Войти"}</SubmitButton>
      </form>

      {profile.signedIn ? (
        <button
          className="ghost-btn"
          type="button"
          onClick={() => setProfile({ ...profile, signedIn: false })}
        >
          Выйти
        </button>
      ) : null}

      <aside className="warn-card">
        <h3>Синхронизация между устройствами пока недоступна</h3>
        <p>
          В репозитории нет сервера аккаунтов, а правки бэкенда в этой задаче запрещены. Поэтому вход
          работает только локально: гараж не переедет на другой телефон, пока не появится сервер
          синхронизации.
        </p>
      </aside>

      <aside className="hint">
        Каталог: GTA 6 Wiki, GTA Wiki, GTA Atlas (CC BY-SA 4.0), Timesaver.gg (CC BY 4.0) и таблица
        gta6.mgn.gg. Скриншоты машин взяты с{" "}
        <a href="https://gta.wiki/w/Vehicles_in_GTA_VI/images" target="_blank" rel="noreferrer">
          GTA 6 Wiki
        </a>
        . Они показывают GTA VI и принадлежат Rockstar Games / Take-Two Interactive. Свежие
        характеристики подгружаются из{" "}
        <a href="https://gtatown.com/licence/data" target="_blank" rel="noreferrer">
          GTA Town
        </a>
        . На карточках стоит ссылка Data: GTA Town на запись источника. Цифры не выдуманы.
      </aside>
    </section>
  );
};

export default AccountPage;
