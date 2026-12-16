import { defineConfig } from "vitest/config";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  plugins: [svelte()],
  resolve: {
    conditions: ["browser"],
  },
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["src/__tests__/**/*.{test,spec}.{ts,js}"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,svelte}"],
      exclude: ["src/__tests__/**", "src/index.ts", "src/**/*.d.ts"],
      thresholds: {
        statements: 88,
        branches: 70,
        functions: 85,
        lines: 88,
      },
    },
  },
});
