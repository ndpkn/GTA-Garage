import {
  attachSession,
  createSession,
  createUser,
  destroySession,
  detachSession,
  findUserByEmail,
  normalizeEmail,
  normalizeName,
  readSessionUser,
  requireUser,
  updateProfileName,
  validateCredentials,
  verifyPassword,
} from "./auth.mjs";
import {
  addPhoto,
  assertCarId,
  assertPhotoId,
  deleteCar,
  deletePhoto,
  deletePhotoById,
  listCars,
  listPhotos,
  loadPhoto,
  loadPhotoById,
  parseCar,
  savePhoto,
  setCoverPhoto,
  upsertCar,
} from "./garage.mjs";
import { errorResponse, isSafeMutation, json, readJson, readPhoto } from "./http.mjs";

const AUTH_WINDOW_MS = 15 * 60 * 1000;
const AUTH_LIMIT = 30;
const authHits = globalThis.authHits ?? new Map();
globalThis.authHits = authHits;

const clientKey = (request) => {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
};

const tooManyAuthAttempts = (request) => {
  const key = clientKey(request);
  const now = Date.now();
  const recent = (authHits.get(key) ?? []).filter((stamp) => now - stamp < AUTH_WINDOW_MS);
  recent.push(now);
  authHits.set(key, recent);
  return recent.length > AUTH_LIMIT;
};

const match = (pathname, pattern) => {
  const pathParts = pathname.split("/").filter(Boolean);
  const patternParts = pattern.split("/").filter(Boolean);
  if (pathParts.length !== patternParts.length) return null;
  const params = {};
  for (let index = 0; index < patternParts.length; index += 1) {
    const expected = patternParts[index];
    const actual = pathParts[index];
    if (expected.startsWith(":")) params[expected.slice(1)] = decodeURIComponent(actual);
    else if (expected !== actual) return null;
  }
  return params;
};

export async function handleApi(request) {
  try {
    if (!isSafeMutation(request)) {
      return errorResponse("Запрос отклонён.", 403);
    }

    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    const method = request.method.toUpperCase();

    if (method === "GET" && pathname === "/api/health") {
      return json({ ok: true });
    }

    if (method === "GET" && pathname === "/api/auth/me") {
      const user = await readSessionUser(request);
      return json({ user });
    }

    if (method === "POST" && pathname === "/api/auth/register") {
      if (tooManyAuthAttempts(request)) return errorResponse("Слишком много попыток. Подождите немного.", 429);
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const password = String(body.password ?? "");
      const name = normalizeName(body.name);
      const invalid = validateCredentials(email, password);
      if (invalid) return errorResponse(invalid, 400);
      const user = await createUser({ email, password, name });
      const token = await createSession(user.id);
      return attachSession(request, json({ user }), token);
    }

    if (method === "POST" && pathname === "/api/auth/login") {
      if (tooManyAuthAttempts(request)) return errorResponse("Слишком много попыток. Подождите немного.", 429);
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const password = String(body.password ?? "");
      const invalid = validateCredentials(email, password);
      if (invalid) return errorResponse("Неверный email или пароль.", 401);
      const row = await findUserByEmail(email);
      if (!row || !(await verifyPassword(password, row.password_hash))) {
        return errorResponse("Неверный email или пароль.", 401);
      }
      const token = await createSession(row.id);
      return attachSession(
        request,
        json({ user: { id: row.id, email: row.email, name: row.profile_name || row.name } }),
        token,
      );
    }

    if (method === "POST" && pathname === "/api/auth/logout") {
      await destroySession(request);
      return detachSession(request, json({ ok: true }));
    }

    if (method === "PATCH" && pathname === "/api/profile") {
      const user = await requireUser(request);
      const body = await readJson(request);
      const name = normalizeName(body.name);
      await updateProfileName(user.id, name);
      return json({ user: { ...user, name } });
    }

    if (method === "GET" && pathname === "/api/garage") {
      const user = await requireUser(request);
      return json({ cars: await listCars(user.id) });
    }

    const carMatch = match(pathname, "/api/garage/:id");
    if (carMatch && method === "PUT") {
      const user = await requireUser(request);
      const body = await readJson(request);
      const car = parseCar(body, carMatch.id);
      if (car.id !== carMatch.id) return errorResponse("Идентификатор машины не совпадает.", 400);
      return json({ car: await upsertCar(user.id, car) });
    }

    if (carMatch && method === "DELETE") {
      const user = await requireUser(request);
      assertCarId(carMatch.id);
      await deleteCar(user.id, carMatch.id);
      return json({ ok: true });
    }

    const carPhotosMatch = match(pathname, "/api/garage/:id/photos");
    if (carPhotosMatch && method === "GET") {
      const user = await requireUser(request);
      assertCarId(carPhotosMatch.id);
      return json({ photos: await listPhotos(user.id, carPhotosMatch.id) });
    }

    if (carPhotosMatch && method === "POST") {
      const user = await requireUser(request);
      assertCarId(carPhotosMatch.id);
      const jpeg = await readPhoto(request);
      if (jpeg.byteLength < 24) return errorResponse("Пустое фото.", 400);
      return json({ photo: await addPhoto(user.id, carPhotosMatch.id, jpeg) });
    }

    const carPhotoMatch = match(pathname, "/api/garage/:id/photos/:photoId");
    if (carPhotoMatch && method === "PATCH") {
      const user = await requireUser(request);
      assertCarId(carPhotoMatch.id);
      assertPhotoId(carPhotoMatch.photoId);
      await setCoverPhoto(user.id, carPhotoMatch.id, carPhotoMatch.photoId);
      return json({ ok: true });
    }

    if (carPhotoMatch && method === "DELETE") {
      const user = await requireUser(request);
      assertCarId(carPhotoMatch.id);
      assertPhotoId(carPhotoMatch.photoId);
      await deletePhotoById(user.id, carPhotoMatch.id, carPhotoMatch.photoId);
      return json({ ok: true });
    }

    const photoItemMatch = match(pathname, "/api/photos/:id/:photoId");
    if (photoItemMatch && method === "GET") {
      const user = await requireUser(request);
      assertCarId(photoItemMatch.id);
      assertPhotoId(photoItemMatch.photoId);
      const jpeg = await loadPhotoById(user.id, photoItemMatch.id, photoItemMatch.photoId);
      if (!jpeg) return errorResponse("Фото не найдено.", 404);
      return new Response(jpeg, {
        status: 200,
        headers: {
          "content-type": "image/jpeg",
          "cache-control": "private, no-store",
        },
      });
    }

    const photoMatch = match(pathname, "/api/photos/:id");
    if (photoMatch && method === "GET") {
      const user = await requireUser(request);
      assertCarId(photoMatch.id);
      const jpeg = await loadPhoto(user.id, photoMatch.id);
      if (!jpeg) return errorResponse("Фото не найдено.", 404);
      return new Response(jpeg, {
        status: 200,
        headers: {
          "content-type": "image/jpeg",
          "cache-control": "private, no-store",
        },
      });
    }

    if (photoMatch && method === "PUT") {
      const user = await requireUser(request);
      assertCarId(photoMatch.id);
      const jpeg = await readPhoto(request);
      if (jpeg.byteLength < 24) return errorResponse("Пустое фото.", 400);
      await savePhoto(user.id, photoMatch.id, jpeg);
      return json({ ok: true });
    }

    if (photoMatch && method === "DELETE") {
      const user = await requireUser(request);
      assertCarId(photoMatch.id);
      await deletePhoto(user.id, photoMatch.id);
      return json({ ok: true });
    }

    return errorResponse("Не найдено.", 404);
  } catch (error) {
    const status = error && typeof error === "object" && "status" in error ? Number(error.status) : 500;
    const message =
      status >= 500 ? "Сервер временно недоступен." : error instanceof Error ? error.message : "Ошибка запроса.";
    if (status >= 500) console.error("api error", error instanceof Error ? error.message : "unknown");
    return errorResponse(message, Number.isFinite(status) ? status : 500);
  }
}
