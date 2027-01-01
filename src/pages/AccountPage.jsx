export default function AccountPage({ profile, carCount, onChange }) {
  function submit(event) {
    event.preventDefault();
    const name = event.currentTarget.elements.namedItem("name").value.trim() || "Денис";
    onChange({ name, signedIn: true });
  }

  return (
    <section className="stack">
      <div className="hero-card">
        <p className="eyebrow">Профиль</p>
        <h2>{profile.signedIn ? profile.name : "Вход на этом устройстве"}</h2>
        <p>В гараже сейчас {carCount} машин. Данные хранятся в браузере этого телефона.</p>
      </div>

      <form className="stack" onSubmit={submit}>
        <label className="field">
          <span>Имя</span>
          <input name="name" defaultValue={profile.name || "Денис"} />
        </label>
        <button className="primary-btn" type="submit">
          {profile.signedIn ? "Сохранить имя" : "Войти"}
        </button>
      </form>

      {profile.signedIn ? (
        <button className="ghost-btn" type="button" onClick={() => onChange({ ...profile, signedIn: false })}>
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
        gta6.mgn.gg. Rockstar официально назвала только несколько бонусных машин. Цифры не выдуманы.
      </aside>
    </section>
  );
}
