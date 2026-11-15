import { defineConfig } from "vite";
import solid from "vite-plugin-solid";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [solid()],
  build: {
    lib: {
      entry: fileURLToPath(new URL("src/index.ts", import.meta.url)),
      formats: ["es", "cjs"],
      fileName: (format) => `index.${format === "es" ? "js" : "cjs"}`,
    },
    rollupOptions: {
      external: ["solid-js", "solid-js/web", "@rivet-kit/core"],
      output: {
        exports: "named",
        assetFileNames: "style.css",
      },
    },
  },
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["src/__tests__/**/*.{test,spec}.{ts,tsx}"],
  },
});
