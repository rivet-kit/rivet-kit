// @ts-nocheck
import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import react from "@vitejs/plugin-react";
import * as compiler from "vue/compiler-sfc";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const ts6 = require("@typescript/typescript6");
if (compiler.registerTS) {
  compiler.registerTS(() => ts6);
}

export default defineConfig({
  plugins: [
    react(),
    vue({
      compiler: compiler as any,
      script: {
        fs: ts6.sys,
      },
    }),
  ],
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["tests/parity/**/*.parity.test.{ts,tsx}"],
  },
});
