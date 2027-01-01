import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { handleNodeApi } from "./node-adapter.mjs";

const dist = join(process.cwd(), "dist");
const port = Number(process.env.PORT || 4173);

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".wasm": "application/wasm",
  ".gz": "application/gzip",
  ".map": "application/json",
};

const safeFile = (urlPath) => {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relative = normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, "");
  return join(dist, relative);
};

createServer(async (req, res) => {
  try {
    if (req.url?.startsWith("/api")) {
      await handleNodeApi(req, res);
      return;
    }

    const requested = req.url === "/" ? "/index.html" : req.url || "/index.html";
    let filePath = safeFile(requested);
    try {
      const info = await stat(filePath);
      if (info.isDirectory()) filePath = join(filePath, "index.html");
    } catch {
      filePath = join(dist, "index.html");
    }

    const type = types[extname(filePath)] || "application/octet-stream";
    res.statusCode = 200;
    res.setHeader("content-type", type);
    createReadStream(filePath).pipe(res);
  } catch (error) {
    console.error("server error", error instanceof Error ? error.message : "unknown");
    res.statusCode = 500;
    res.end("Server error");
  }
}).listen(port, "0.0.0.0", () => {
  console.log(`Garage app http://127.0.0.1:${port}`);
});
