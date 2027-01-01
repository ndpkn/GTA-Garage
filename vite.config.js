import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { garageApiPlugin } from "./server/vite-plugin.mjs";

export default defineConfig({
  plugins: [react(), garageApiPlugin()],
  build: {
    sourcemap: false,
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
  preview: {
    host: "0.0.0.0",
    port: 4173,
  },
});
