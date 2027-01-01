import { handleNodeApi } from "./node-adapter.mjs";

export const garageApiPlugin = () => ({
  name: "garage-api",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url?.startsWith("/api")) {
        next();
        return;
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
  },
  configurePreviewServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url?.startsWith("/api")) {
        next();
        return;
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
  },
});
