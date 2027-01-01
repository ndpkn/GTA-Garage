const JSON_LIMIT = 64 * 1024;
const PHOTO_LIMIT = 2 * 1024 * 1024;

export const json = (data, status = 200, headers = {}) => {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "private, no-store",
      ...headers,
    },
  });
};

export const errorResponse = (message, status) => {
  return json({ error: message }, status);
};

export const readJson = async (request, limit = JSON_LIMIT) => {
  const buffer = await readBody(request, limit);
  if (buffer.byteLength === 0) return {};
  try {
    return JSON.parse(new TextDecoder().decode(buffer));
  } catch {
    throw Object.assign(new Error("Некорректный JSON"), { status: 400 });
  }
};

export const readBody = async (request, limit) => {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > limit) {
    throw Object.assign(new Error("Слишком большой запрос"), { status: 413 });
  }

  const buffer = new Uint8Array(await request.arrayBuffer());
  if (buffer.byteLength > limit) {
    throw Object.assign(new Error("Слишком большой запрос"), { status: 413 });
  }
  return buffer;
};

export const readPhoto = (request) => readBody(request, PHOTO_LIMIT);

export const isSafeMutation = (request) => {
  if (request.method === "GET" || request.method === "HEAD") return true;
  const site = request.headers.get("sec-fetch-site");
  if (!site) return true;
  return site === "same-origin" || site === "none";
};

export const cookieSecure = (request) => {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0].trim() === "https";
  return new URL(request.url).protocol === "https:";
};

export const readCookie = (request, name) => {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return "";
};

export const sessionCookie = (request, token, maxAgeSeconds) => {
  const parts = [
    `gta_garage_session=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (cookieSecure(request)) parts.push("Secure");
  return parts.join("; ");
};

export const clearSessionCookie = (request) => {
  const parts = ["gta_garage_session=", "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=0"];
  if (cookieSecure(request)) parts.push("Secure");
  return parts.join("; ");
};
