import { build } from "vite";
import solid from "vite-plugin-solid";
import { fileURLToPath } from "node:url";

await build({
  configFile: false,
  plugins: [solid({ ssr: true })],
  build: {
    ssr: true,
    outDir: "dist",
    emptyOutDir: false,
    rollupOptions: {
      input: fileURLToPath(new URL("../src/index.ts", import.meta.url)),
      external: ["solid-js", "solid-js/web", "@rivet-kit/core"],
      output: {
        entryFileNames: "server.js",
        format: "es",
      },
    },
  },
});
