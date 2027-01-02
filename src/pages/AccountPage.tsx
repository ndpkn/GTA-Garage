import { useActionState, useState } from "react";
import { navigate } from "../app/hash-route";
import { useGarage } from "../app/garage-context";
import { Field } from "../components/Field";
import { PasswordField } from "../components/PasswordField";
import { SubmitButton } from "../components/SubmitButton";

const AccountPage = () => {
  const { profile, cars, apiAvailable, register, login, logout, saveName } = useGarage();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [formError, setFormError] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registerName, setRegisterName] = useState("");

  const [, saveNameAction] = useActionState(async (_previous: string, formData: FormData) => {
    try {
      await saveName(String(formData.get("name") ?? ""));
      setFormError("");
      setEditingName(false);
      return "";
    } catch (error) {
      const message = error instanceof Error ? error.message : "Не получилось сохранить имя.";
      setFormError(message);
      return message;
    }
  }, "");

  const [, authAction] = useActionState(async (_previous: string, formData: FormData) => {
    const nextEmail = String(formData.get("email") ?? email);
    const nextPassword = String(formData.get("password") ?? password);
    const nextName = String(formData.get("name") ?? registerName);
    setEmail(nextEmail);
    setPassword(nextPassword);
    setRegisterName(nextName);
    try {
      if (mode === "register") {
        await register(nextEmail, nextPassword, nextName);
        navigate("#/");
      } else {
        await login(nextEmail, nextPassword);
      }
      setFormError("");
      return "";
    } catch (error) {
      const message = error instanceof Error ? error.message : "Не получилось войти.";
      setFormError(message);
      return message;
    }
  }, "");

  const [, localAction] = useActionState(async (_previous: string, formData: FormData) => {
    try {
      await saveName(String(formData.get("name") ?? ""));
      setFormError("");
      return "";
    } catch (error) {
      const message = error instanceof Error ? error.message : "Не получилось сохранить имя.";
      setFormError(message);
      return message;
    }
  }, "");

  return (
    <section className="stack">
      <div className="hero-card">
        <p className="eyebrow">Профиль</p>
        <h2>{profile.signedIn ? profile.name : apiAvailable ? "Вход в гараж" : "Вход на этом устройстве"}</h2>
        <p>
          В гараже сейчас {cars.length} машин.{" "}
          {profile.signedIn && profile.email
            ? `Аккаунт ${profile.email}. Гараж и фото синхронизируются после входа.`
            : apiAvailable
              ? "Зарегистрируйтесь или войдите, чтобы гараж открывался на другом телефоне."
              : "Сервер сейчас недоступен, поэтому гараж хранится в браузере этого телефона."}
        </p>
      </div>

      {profile.signedIn && !editingName ? (
        <button className="ghost-btn" type="button" onClick={() => setEditingName(true)}>
          Изменить имя
        </button>
      ) : null}

      {profile.signedIn && editingName ? (
        <form className="stack" action={saveNameAction}>
          <Field label="Имя">
            <input name="name" defaultValue={profile.name} />
          </Field>
          <SubmitButton>Сохранить</SubmitButton>
          <button className="ghost-btn" type="button" onClick={() => setEditingName(false)}>
            Отмена
          </button>
        </form>
      ) : null}

      {profile.signedIn ? (
        <button className="ghost-btn" type="button" onClick={() => logout().catch((error: unknown) => {
          setFormError(error instanceof Error ? error.message : "Не получилось выйти.");
        })}>
          Выйти
        </button>
      ) : null}

      {!profile.signedIn && apiAvailable ? (
        <>
          <div className="auth-switch">
            <button
              className={mode === "login" ? "primary-btn" : "ghost-btn"}
              type="button"
              onClick={() => setMode("login")}
            >
              Вход
            </button>
            <button
              className={mode === "register" ? "primary-btn" : "ghost-btn"}
              type="button"
              onClick={() => setMode("register")}
            >
              Регистрация
            </button>
          </div>

          <form className="stack" action={authAction}>
            {mode === "register" ? (
              <Field label="Имя">
                <input
                  name="name"
                  autoComplete="name"
                  value={registerName}
                  onChange={(event) => setRegisterName(event.target.value)}
                />
              </Field>
            ) : null}
            <Field label="Email">
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>
            <PasswordField
              label="Пароль"
              name="password"
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              minLength={8}
              required
              value={password}
              onChange={setPassword}
            />
            <SubmitButton>{mode === "register" ? "Создать аккаунт" : "Войти"}</SubmitButton>
          </form>
        </>
      ) : null}

      {!profile.signedIn && !apiAvailable ? (
        <form className="stack" action={localAction}>
          <Field label="Имя">
            <input name="name" defaultValue={profile.name || "Денис"} />
          </Field>
          <SubmitButton>Войти</SubmitButton>
        </form>
      ) : null}

      {formError ? (
        <p className="status form-error" role="alert">
          {formError}
        </p>
      ) : null}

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
