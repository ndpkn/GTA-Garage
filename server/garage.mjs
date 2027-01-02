import { sql } from "./db.mjs";

const CONDITIONS = new Set(["сток", "после тюнинга", "битая", "на продажу"]);
const CAR_ID_RE = /^[a-zA-Z0-9._:-]{1,80}$/;

const asObject = (value, fallback) => {
  return value && typeof value === "object" && !Array.isArray(value) ? value : fallback;
};

const emptyField = () => ({ value: null, uncertain: false, sources: [] });

const emptyStats = () => ({
  speed: emptyField(),
  acceleration: emptyField(),
  handling: emptyField(),
  offroad: emptyField(),
  strength: emptyField(),
});

export const assertCarId = (id) => {
  if (!CAR_ID_RE.test(id)) {
    throw Object.assign(new Error("Некорректный идентификатор машины."), { status: 400 });
  }
};

export const parseCar = (input, fallbackId) => {
  if (!input || typeof input !== "object") {
    throw Object.assign(new Error("Некорректная карточка машины."), { status: 400 });
  }

  const id = String(input.id ?? fallbackId ?? "").trim();
  assertCarId(id);

  const catalogId = String(input.catalogId ?? "").trim();
  const name = String(input.name ?? "").trim();
  if (!catalogId || !name) {
    throw Object.assign(new Error("У машины должны быть модель и название."), { status: 400 });
  }

  const condition = String(input.condition ?? "сток");
  if (!CONDITIONS.has(condition)) {
    throw Object.assign(new Error("Некорректное состояние машины."), { status: 400 });
  }

  const yearValue = input.year;
  const year = yearValue === null || yearValue === undefined || yearValue === "" ? null : Number(yearValue);

  return {
    id,
    catalogId: catalogId.slice(0, 80),
    name: name.slice(0, 120),
    manufacturer: String(input.manufacturer ?? "").slice(0, 80),
    manufacturerUncertain: Boolean(input.manufacturerUncertain),
    model: String(input.model ?? "").slice(0, 80),
    year: Number.isFinite(year) ? year : null,
    classRu: String(input.classRu ?? "").slice(0, 80),
    nickname: String(input.nickname ?? "").slice(0, 80),
    plate: String(input.plate ?? "").slice(0, 32),
    color: String(input.color ?? "").slice(0, 40),
    location: String(input.location ?? "").slice(0, 80),
    notes: String(input.notes ?? "").slice(0, 2000),
    condition,
    stats: asObject(input.stats, emptyStats()),
    seats: asObject(input.seats, emptyField()),
    tracker: asObject(input.tracker, emptyField()),
    sellValue: asObject(input.sellValue, emptyField()),
    registerCost: asObject(input.registerCost, emptyField()),
    addedAt: typeof input.addedAt === "string" ? input.addedAt : new Date().toISOString(),
    hasPhoto: Boolean(input.hasPhoto),
  };
};

const rowToCar = (row) => ({
  id: row.id,
  catalogId: row.catalog_id,
  name: row.name,
  manufacturer: row.manufacturer,
  manufacturerUncertain: row.manufacturer_uncertain,
  model: row.model,
  year: row.year,
  classRu: row.class_ru,
  nickname: row.nickname,
  plate: row.plate,
  color: row.color,
  location: row.location,
  notes: row.notes,
  condition: row.condition,
  stats: row.stats,
  seats: row.seats,
  tracker: row.tracker,
  sellValue: row.sell_value,
  registerCost: row.register_cost,
  addedAt: row.added_at ? new Date(row.added_at).toISOString() : undefined,
  hasPhoto: row.has_photo,
});

export const listCars = async (userId) => {
  const rows = await sql(
    `select * from garage_cars
     where user_id = $1
     order by added_at desc nulls last, name asc`,
    [userId],
  );
  return rows.map(rowToCar);
};

export const upsertCar = async (userId, car) => {
  await sql(
    `insert into garage_cars (
       user_id, id, catalog_id, name, manufacturer, manufacturer_uncertain, model, year, class_ru,
       nickname, plate, color, location, notes, condition, stats, seats, tracker, sell_value,
       register_cost, added_at, has_photo
     ) values (
       $1, $2, $3, $4, $5, $6, $7, $8, $9,
       $10, $11, $12, $13, $14, $15, $16::jsonb, $17::jsonb, $18::jsonb, $19::jsonb,
       $20::jsonb, $21, $22
     )
     on conflict (user_id, id) do update set
       catalog_id = excluded.catalog_id,
       name = excluded.name,
       manufacturer = excluded.manufacturer,
       manufacturer_uncertain = excluded.manufacturer_uncertain,
       model = excluded.model,
       year = excluded.year,
       class_ru = excluded.class_ru,
       nickname = excluded.nickname,
       plate = excluded.plate,
       color = excluded.color,
       location = excluded.location,
       notes = excluded.notes,
       condition = excluded.condition,
       stats = excluded.stats,
       seats = excluded.seats,
       tracker = excluded.tracker,
       sell_value = excluded.sell_value,
       register_cost = excluded.register_cost,
       added_at = excluded.added_at,
       has_photo = excluded.has_photo`,
    [
      userId,
      car.id,
      car.catalogId,
      car.name,
      car.manufacturer,
      car.manufacturerUncertain,
      car.model,
      car.year,
      car.classRu,
      car.nickname,
      car.plate,
      car.color,
      car.location,
      car.notes,
      car.condition,
      JSON.stringify(car.stats),
      JSON.stringify(car.seats),
      JSON.stringify(car.tracker),
      JSON.stringify(car.sellValue),
      JSON.stringify(car.registerCost),
      car.addedAt,
      car.hasPhoto,
    ],
  );
  return car;
};

export const deleteCar = async (userId, carId) => {
  await sql("delete from garage_cars where user_id = $1 and id = $2", [userId, carId]);
};

export const carExists = async (userId, carId) => {
  const rows = await sql("select 1 from garage_cars where user_id = $1 and id = $2", [userId, carId]);
  return rows.length > 0;
};

const PHOTO_ID_RE = /^[a-zA-Z0-9._:-]{1,80}$/;

export const assertPhotoId = (id) => {
  if (!PHOTO_ID_RE.test(id)) {
    throw Object.assign(new Error("Некорректный идентификатор фото."), { status: 400 });
  }
};

const jpegBuffer = (value) => {
  return Buffer.isBuffer(value) ? value : Buffer.from(value);
};

const refreshHasPhoto = async (userId, carId) => {
  const rows = await sql("select 1 from garage_photos where user_id = $1 and car_id = $2 limit 1", [userId, carId]);
  await sql("update garage_cars set has_photo = $3 where user_id = $1 and id = $2", [userId, carId, rows.length > 0]);
};

const ensureCover = async (userId, carId) => {
  const covers = await sql(
    "select id from garage_photos where user_id = $1 and car_id = $2 and is_cover = true limit 1",
    [userId, carId],
  );
  if (covers[0]) return;
  const next = await sql(
    "select id from garage_photos where user_id = $1 and car_id = $2 order by sort_order asc, updated_at asc limit 1",
    [userId, carId],
  );
  if (!next[0]) return;
  await sql("update garage_photos set is_cover = true where user_id = $1 and car_id = $2 and id = $3", [
    userId,
    carId,
    next[0].id,
  ]);
};

export const listPhotos = async (userId, carId) => {
  const rows = await sql(
    `select id, is_cover, sort_order
     from garage_photos
     where user_id = $1 and car_id = $2
     order by is_cover desc, sort_order asc, updated_at asc`,
    [userId, carId],
  );
  return rows.map((row) => ({
    id: row.id,
    cover: Boolean(row.is_cover),
    sortOrder: Number(row.sort_order) || 0,
  }));
};

export const addPhoto = async (userId, carId, jpeg, photoId) => {
  if (!(await carExists(userId, carId))) {
    throw Object.assign(new Error("Машина не найдена."), { status: 404 });
  }
  const id = photoId && PHOTO_ID_RE.test(photoId) ? photoId : crypto.randomUUID();
  const existing = await sql("select 1 from garage_photos where user_id = $1 and car_id = $2 limit 1", [userId, carId]);
  const orderRows = await sql(
    "select coalesce(max(sort_order), -1) as max_order from garage_photos where user_id = $1 and car_id = $2",
    [userId, carId],
  );
  const sortOrder = Number(orderRows[0]?.max_order ?? -1) + 1;
  await sql(
    `insert into garage_photos (user_id, car_id, id, jpeg, sort_order, is_cover, updated_at)
     values ($1, $2, $3, $4, $5, $6, now())`,
    [userId, carId, id, Buffer.from(jpeg), sortOrder, existing.length === 0],
  );
  await refreshHasPhoto(userId, carId);
  return { id, cover: existing.length === 0, sortOrder };
};

export const savePhoto = async (userId, carId, jpeg) => {
  return addPhoto(userId, carId, jpeg);
};

export const loadPhoto = async (userId, carId) => {
  const rows = await sql(
    `select jpeg from garage_photos
     where user_id = $1 and car_id = $2
     order by is_cover desc, sort_order asc, updated_at asc
     limit 1`,
    [userId, carId],
  );
  if (!rows[0]) return null;
  return jpegBuffer(rows[0].jpeg);
};

export const loadPhotoById = async (userId, carId, photoId) => {
  const rows = await sql("select jpeg from garage_photos where user_id = $1 and car_id = $2 and id = $3", [
    userId,
    carId,
    photoId,
  ]);
  if (!rows[0]) return null;
  return jpegBuffer(rows[0].jpeg);
};

export const setCoverPhoto = async (userId, carId, photoId) => {
  const rows = await sql("select 1 from garage_photos where user_id = $1 and car_id = $2 and id = $3", [
    userId,
    carId,
    photoId,
  ]);
  if (!rows[0]) {
    throw Object.assign(new Error("Фото не найдено."), { status: 404 });
  }
  await sql("update garage_photos set is_cover = false where user_id = $1 and car_id = $2", [userId, carId]);
  await sql("update garage_photos set is_cover = true, updated_at = now() where user_id = $1 and car_id = $2 and id = $3", [
    userId,
    carId,
    photoId,
  ]);
};

export const deletePhotoById = async (userId, carId, photoId) => {
  await sql("delete from garage_photos where user_id = $1 and car_id = $2 and id = $3", [userId, carId, photoId]);
  await ensureCover(userId, carId);
  await refreshHasPhoto(userId, carId);
};

export const deletePhoto = async (userId, carId) => {
  await sql("delete from garage_photos where user_id = $1 and car_id = $2", [userId, carId]);
  await refreshHasPhoto(userId, carId);
};
