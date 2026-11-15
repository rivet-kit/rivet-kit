// @ts-nocheck
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@rivet-kit/core/theme.css": path.resolve(__dirname, "../../packages/core/dist/theme.css"),
      "@rivet-kit/core/style.css": path.resolve(__dirname, "../../packages/core/dist/style.css"),
      "@rivet-kit/core": path.resolve(__dirname, "../../packages/core/src/index.ts"),
      "@rivet-kit/react/style.css": path.resolve(__dirname, "../../packages/react/dist/style.css"),
      "@rivet-kit/react": path.resolve(__dirname, "../../packages/react/src/index.ts"),
    },
  },
  server: {
    port: 5173,
  },
});
