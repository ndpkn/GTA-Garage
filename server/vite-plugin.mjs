import { handleNodeApi } from "./node-adapter.mjs";

const requestPath = (req) => {
  return String(req.originalUrl || req.url || "");
};

const isApiRequest = (req) => {
  const path = requestPath(req).split("?")[0];
  return path === "/api" || path.startsWith("/api/");
};

const attachApi = (server) => {
  server.middlewares.use(async (req, res, next) => {
    if (!isApiRequest(req)) {
      next();
      return;
    }

    if (!req.url?.startsWith("/api") && req.originalUrl) {
      req.url = req.originalUrl;
    }

    try {
      await handleNodeApi(req, res);
    } catch (error) {
      console.error("api error", error instanceof Error ? error.message : "unknown");
      res.statusCode = 500;
      res.setHeader("content-type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ error: "Сервер временно недоступен." }));
    }
  });
};

export const garageApiPlugin = () => ({
  name: "garage-api",
  enforce: "pre",
  configureServer(server) {
    attachApi(server);
  },
  configurePreviewServer(server) {
    attachApi(server);
  },
});
