import { createHash, randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { sql } from "./db.mjs";
import { clearSessionCookie, readCookie, sessionCookie } from "./http.mjs";

const scrypt = promisify(scryptCallback);
const SESSION_COOKIE = "gta_garage_session";
const SESSION_DAYS = 30;
const SESSION_MAX_AGE = SESSION_DAYS * 24 * 60 * 60;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hashToken = (token) => createHash("sha256").update(token).digest("hex");

export const hashPassword = async (password) => {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${Buffer.from(hash).toString("hex")}`;
};

export const verifyPassword = async (password, stored) => {
  const [scheme, saltHex, hashHex] = String(stored).split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const salt = Buffer.from(saltHex, "hex");
  const expected = Buffer.from(hashHex, "hex");
  const actual = Buffer.from(await scrypt(password, salt, expected.length));
  return actual.length === expected.length && timingSafeEqual(actual, expected);
};

export const normalizeEmail = (value) => String(value ?? "").trim().toLowerCase();

export const normalizeName = (value) => {
  const name = String(value ?? "").trim().slice(0, 40);
  return name || "Игрок";
};

export const validateCredentials = (email, password) => {
  if (!EMAIL_RE.test(email) || email.length > 120) {
    return "Укажите корректный email.";
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 72) {
    return "Пароль должен быть от 8 до 72 символов.";
  }
  return "";
};

const publicUser = (row) => ({
  id: row.id,
  email: row.email,
  name: row.profile_name || row.name,
});

export const createUser = async ({ email, password, name }) => {
  const id = randomUUID();
  const passwordHash = await hashPassword(password);
  try {
    await sql(
      "insert into users (id, email, password_hash, name) values ($1, $2, $3, $4)",
      [id, email, passwordHash, name],
    );
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
    const message = error instanceof Error ? error.message : "";
    if (code === "23505" || /unique|duplicate/i.test(message)) {
      throw Object.assign(new Error("Этот email уже зарегистрирован."), { status: 409 });
    }
    throw error;
  }
  await sql("insert into profiles (user_id, name) values ($1, $2)", [id, name]);
  return { id, email, name };
};

export const findUserByEmail = async (email) => {
  const rows = await sql(
    `select users.id, users.email, users.name, users.password_hash, profiles.name as profile_name
     from users
     left join profiles on profiles.user_id = users.id
     where users.email = $1`,
    [email],
  );
  return rows[0] ?? null;
};

export const createSession = async (userId) => {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000).toISOString();
  await sql("delete from sessions where expires_at < now()");
  await sql(
    "insert into sessions (id, user_id, token_hash, expires_at) values ($1, $2, $3, $4)",
    [randomUUID(), userId, hashToken(token), expiresAt],
  );
  return token;
};

export const destroySession = async (request) => {
  const token = readCookie(request, SESSION_COOKIE);
  if (token) {
    await sql("delete from sessions where token_hash = $1", [hashToken(token)]);
  }
};

export const readSessionUser = async (request) => {
  const token = readCookie(request, SESSION_COOKIE);
  if (!token) return null;
  const rows = await sql(
    `select users.id, users.email, users.name, profiles.name as profile_name
     from sessions
     join users on users.id = sessions.user_id
     left join profiles on profiles.user_id = users.id
     where sessions.token_hash = $1 and sessions.expires_at > now()`,
    [hashToken(token)],
  );
  return rows[0] ? publicUser(rows[0]) : null;
};

export const requireUser = async (request) => {
  const user = await readSessionUser(request);
  if (!user) {
    throw Object.assign(new Error("Нужно войти в аккаунт."), { status: 401 });
  }
  return user;
};

export const updateProfileName = async (userId, name) => {
  await sql("update users set name = $2 where id = $1", [userId, name]);
  await sql("update profiles set name = $2 where user_id = $1", [userId, name]);
};

export const attachSession = (request, response, token) => {
  const headers = new Headers(response.headers);
  headers.append("set-cookie", sessionCookie(request, token, SESSION_MAX_AGE));
  return new Response(response.body, { status: response.status, headers });
};

export const detachSession = (request, response) => {
  const headers = new Headers(response.headers);
  headers.append("set-cookie", clearSessionCookie(request));
  return new Response(response.body, { status: response.status, headers });
};
