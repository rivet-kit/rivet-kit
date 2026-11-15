import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@rivet-kit/core/icons": path.resolve(
        import.meta.dirname,
        "packages/core/src/icons/index.ts",
      ),
      "@rivet-kit/core/theme": path.resolve(
        import.meta.dirname,
        "packages/core/src/theme/index.ts",
      ),
      "@rivet-kit/core/components": path.resolve(
        import.meta.dirname,
        "packages/core/src/components/index.ts",
      ),
      "@rivet-kit/core": path.resolve(import.meta.dirname, "packages/core/src/index.ts"),
    },
  },
  test: {
    environment: "happy-dom",
    globals: true,
    include: [
      "packages/core/src/**/*.test.ts",
      "packages/react/src/**/*.test.{ts,tsx}",
      "packages/vue3/src/__tests__/composables/**/*.test.ts",
      "packages/vue3/src/__tests__/theme.test.ts",
    ],
    exclude: [
      "**/node_modules/**",
      "**/*.test-d.ts",
      "packages/react/src/__tests__/registryAndBarrel.test.ts",
    ],
  },
});
