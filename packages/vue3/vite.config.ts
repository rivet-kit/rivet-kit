import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import * as compiler from "vue/compiler-sfc";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const require = createRequire(import.meta.url);
const ts6 = require("@typescript/typescript6");
if (compiler.registerTS) {
  compiler.registerTS(() => ts6);
}

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    vue({
      compiler: compiler as typeof import("vue/compiler-sfc"),
      script: {
        fs: ts6.sys,
      },
    }),
  ],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
        theme: resolve(__dirname, "src/theme/index.ts"),
      },
      name: "RivetKitVue3",
      fileName: (format, entryName) => `${entryName}.${format === "es" ? "js" : "cjs"}`,
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: ["vue", "vue-router"],
      output: {
        exports: "named",
        assetFileNames: "style.css",
        globals: {
          vue: "Vue",
          "vue-router": "VueRouter",
        },
      },
    },
  },
});
