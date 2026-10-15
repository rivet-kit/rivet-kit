#!/usr/bin/env node
const Module = require("node:module");
const path = require("node:path");

let astro2tsxCached = null;
function getAstro2Tsx() {
  if (astro2tsxCached) return astro2tsxCached;
  const { readFileSync } = require("node:fs");
  const path = require("node:path");
  const { getDefaultContext, instantiateNapiModuleSync, WASI } = require("@napi-rs/wasm-runtime");
  const wasmPath = path.resolve(
    __dirname,
    "../../../node_modules/@astrojs/astro2tsx/astro2tsx.wasm32-wasi.wasm",
  );
  const wasi = new WASI({ version: "preview1", env: process.env });
  const memory = new WebAssembly.Memory({ initial: 4000, maximum: 65536, shared: true });
  const { napiModule } = instantiateNapiModuleSync(readFileSync(wasmPath), {
    context: getDefaultContext(),
    wasi,
    overwriteImports(importObject) {
      importObject.env = {
        ...importObject.env,
        ...importObject.napi,
        ...importObject.emnapi,
        memory,
      };
      return importObject;
    },
    beforeInit({ instance }) {
      for (const name of Object.keys(instance.exports)) {
        if (name.startsWith("__napi_register__")) instance.exports[name]();
      }
    },
  });
  astro2tsxCached = napiModule.exports;
  return astro2tsxCached;
}

const orig = Module._load;
Module._load = function (req, parent, isMain) {
  if (req === "typescript" || req.endsWith("/typescript/lib/typescript.js")) {
    try {
      const ts = orig("@typescript/typescript6", parent, isMain);
      if (!ts.default) {
        ts.default = ts;
      }
      return ts;
    } catch {
      // fallback
    }
  }
  if (
    req === "@astrojs/astro2tsx" ||
    req.endsWith("/astro2tsx/index.js") ||
    req.includes("@astrojs/astro2tsx")
  ) {
    return getAstro2Tsx();
  }
  return orig(req, parent, isMain);
};

const { AstroCheck } = require("@astrojs/language-server");

async function run() {
  const targetDir = path.resolve(__dirname, "..");
  console.log(`Getting diagnostics for Astro files in ${targetDir}...`);
  const tsPath = require.resolve("@typescript/typescript6");
  const checker = new AstroCheck(targetDir, tsPath);
  const result = await checker.lint({ logErrors: { level: "warning" } });

  if (result.errors > 0) {
    console.error(
      `\nResult (${result.fileChecked} files): ${result.errors} error(s), ${result.warnings} warning(s)`,
    );
    process.exit(1);
  }
  console.log(
    `\nResult (${result.fileChecked} files): ${result.errors} error(s), ${result.warnings} warning(s)`,
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
