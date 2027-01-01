import { handleApi } from "./router.mjs";

const hopByHop = new Set(["connection", "keep-alive", "transfer-encoding", "upgrade"]);

export const nodeRequestToWeb = async (req) => {
  const host = req.headers.host || "127.0.0.1";
  const proto = req.headers["x-forwarded-proto"] || "http";
  const url = `${proto}://${host}${req.url}`;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined || hopByHop.has(key)) continue;
    headers.set(key, Array.isArray(value) ? value.join(", ") : value);
  }

  const method = req.method || "GET";
  if (method === "GET" || method === "HEAD") {
    return new Request(url, { method, headers });
  }

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return new Request(url, { method, headers, body: Buffer.concat(chunks) });
};

export const writeWebResponse = async (res, response) => {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    if (key === "set-cookie") return;
    res.setHeader(key, value);
  });
  const cookies = response.headers.getSetCookie?.() ?? [];
  if (cookies.length > 0) res.setHeader("set-cookie", cookies);
  const buffer = Buffer.from(await response.arrayBuffer());
  res.end(buffer);
};

export const handleNodeApi = async (req, res) => {
  const request = await nodeRequestToWeb(req);
  const response = await handleApi(request);
  await writeWebResponse(res, response);
};
