import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: "happy-dom",
    globals: true,
    exclude: ["**/node_modules/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      // All of src/, not just components/*.vue: compat.ts (toast store +
      // installHerbFullUi) and the composables were previously unmeasured.
      include: ["src/**/*.{ts,vue}"],
      exclude: ["src/__tests__/**", "src/**/*.d.ts", "src/icons/icon.types.ts"],
      // Measured 2026-10-03 (#257). Lines/functions are complete; the few
      // uncovered branches are mostly SSR `typeof window` guards and `??`
      // fallbacks behind prop defaults. Raise, never lower.
      thresholds: {
        lines: 100,
        branches: 97,
        functions: 100,
        statements: 99,
      },
    },
  },
});
