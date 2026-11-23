import { build } from "vite";
import solid from "vite-plugin-solid";
import { fileURLToPath } from "node:url";

const input = fileURLToPath(new URL("../src/index.ts", import.meta.url));
const external = ["solid-js", "solid-js/web", "@rivet-kit/core"];

for (const [format, entryFileNames] of [
  ["es", "server.js"],
  ["cjs", "server.cjs"],
]) {
  await build({
    configFile: false,
    plugins: [solid({ ssr: true })],
    build: {
      ssr: true,
      outDir: "dist",
      emptyOutDir: false,
      rollupOptions: {
        input,
        external,
        output: {
          entryFileNames,
          format,
          exports: "named",
        },
      },
    },
  });
}
