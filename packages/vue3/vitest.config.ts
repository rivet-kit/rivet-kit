import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import * as compiler from "vue/compiler-sfc";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const ts6 = require("@typescript/typescript6");
if (compiler.registerTS) {
  compiler.registerTS(() => ts6);
}

export default defineConfig({
  plugins: [
    vue({
      compiler: compiler as typeof import("vue/compiler-sfc"),
      script: {
        fs: ts6.sys,
      },
    }),
  ],
  test: {
    environment: "happy-dom",
    globals: true,
    exclude: ["**/node_modules/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      // All of src/, not just components/*.vue: compat.ts (toast store +
      // installRivetKit) and the composables were previously unmeasured.
      include: ["src/**/*.{ts,vue}"],
      exclude: [
        "src/__tests__/**",
        "src/**/*.d.ts",
        "src/icons/icon.types.ts",
        "src/icons/iconRegistry.ts",
        "src/index.ts",
        "src/theme/index.ts",
      ],
      // Measured 2026-10-03 (#257). Lines/functions are complete; the few
      // uncovered branches are mostly SSR `typeof window` guards and `??`
      // fallbacks behind prop defaults. Raise, never lower.
      thresholds: {
        lines: 92,
        branches: 80,
        functions: 88,
        statements: 92,
      },
    },
  },
});
