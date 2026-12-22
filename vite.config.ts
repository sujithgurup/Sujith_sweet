import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // In dev, forward /api to the menu server (npm run server).
  server: { proxy: { "/api": "http://localhost:3001" } },
});
