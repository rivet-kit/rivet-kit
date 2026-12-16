import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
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
  test: {
    environment: "happy-dom",
    globals: true,
    exclude: ["**/node_modules/**", "**/dist/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/__tests__/**", "src/main.tsx"],
      thresholds: {
        statements: 80,
        branches: 70,
        functions: 75,
        lines: 80,
      },
    },
  },
});
