// @ts-nocheck
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// 1. Bridge vue-tsc
try {
  const p = require.resolve("vue-tsc/bin/vue-tsc.js");
  const c = fs.readFileSync(p, "utf8");
  if (!c.includes("@typescript/typescript6")) {
    fs.writeFileSync(
      p,
      `#!/usr/bin/env node\nlet t; try { t=require.resolve("@typescript/typescript6/lib/tsc.js"); } catch {} require("../index.js").run(t);\n`,
    );
  }
} catch {
  // Ignore if vue-tsc not installed
}

// 2. Bridge svelte2tsx
try {
  const p = require.resolve("svelte2tsx/index.js");
  const c = fs.readFileSync(p, "utf8");
  if (c.includes("var ts = require('typescript');")) {
    fs.writeFileSync(
      p,
      c.replace(
        "var ts = require('typescript');",
        "var ts; try { ts = require('@typescript/typescript6'); } catch { ts = require('typescript'); }",
      ),
    );
  }
} catch {
  // Ignore if svelte2tsx not installed
}

// 3. Bridge @sveltejs/package
try {
  const p = require
    .resolve("@sveltejs/package/package.json")
    .replace("package.json", "src/typescript.js");
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, "utf8");
    if (c.includes("return (await import('typescript')).default;")) {
      fs.writeFileSync(
        p,
        c.replace(
          "return (await import('typescript')).default;",
          'const mod = await import("@typescript/typescript6").catch(() => import("typescript")); return mod.default?.sys ? mod.default : (mod.sys ? mod : (mod.default || mod));',
        ),
      );
    }
  }
} catch {
  // Ignore if @sveltejs/package not installed
}

// 4. Bridge svelte-check
try {
  const p = require.resolve("svelte-check/bin/ts-version-check.js");
  const c = fs.readFileSync(p, "utf8");
  if (c.includes("const pkg = require('typescript/package.json');")) {
    fs.writeFileSync(
      p,
      c.replace(
        "const pkg = require('typescript/package.json');",
        "let pkg; try { pkg = require('@typescript/typescript6/package.json'); } catch { pkg = require('typescript/package.json'); }",
      ),
    );
  }
} catch {
  // Ignore if svelte-check not installed
}

// 5. Bridge rolldown styleText in Node < 20.17
try {
  const sharedDir = new URL("../node_modules/rolldown/dist/shared", import.meta.url);
  const files = fs.readdirSync(sharedDir);
  for (const file of files) {
    if (file.startsWith("create-bundler-option-") && file.endsWith(".mjs")) {
      const p = new URL(`../node_modules/rolldown/dist/shared/${file}`, import.meta.url);
      const c = fs.readFileSync(p, "utf8");
      if (c.includes('import { formatWithOptions, styleText } from "node:util";')) {
        fs.writeFileSync(
          p,
          c.replace(
            'import { formatWithOptions, styleText } from "node:util";',
            'import { formatWithOptions } from "node:util"; const styleText = (...args) => (args.length > 1 ? args[1] : (args[0] || ""));',
          ),
        );
      }
    }
  }
} catch {
  // Ignore if rolldown not installed
}

// 6. Bridge vite parseEnv & crypto.hash in Node < 20.12 / 21.7
try {
  const p = new URL("../node_modules/vite/dist/node/chunks/node.js", import.meta.url);
  if (fs.existsSync(p)) {
    let c = fs.readFileSync(p, "utf8");
    let changed = false;
    if (c.includes(", parseEnv,")) {
      c = c
        .replace(", parseEnv,", ",")
        .replace(
          "const parsedEnv = parseEnv(",
          "const parseEnv = (content) => Object.fromEntries(content.split(/\\r?\\n/).filter((l) => l && !l.startsWith('#') && l.includes('=')).map((l) => { const idx = l.indexOf('='); return [l.slice(0, idx).trim(), l.slice(idx + 1).trim().replace(/^[\"']|[\"']$/g, '')]; })); const parsedEnv = parseEnv(",
        );
      changed = true;
    }
    if (c.includes('const h = crypto.hash("sha256", text, "hex")')) {
      c = c.replace(
        'const h = crypto.hash("sha256", text, "hex")',
        'const h = (crypto.hash ? crypto.hash("sha256", text, "hex") : crypto.createHash("sha256").update(text).digest("hex"))',
      );
      changed = true;
    }
    if (changed) {
      fs.writeFileSync(p, c);
    }
  }
} catch {
  // Ignore if vite not installed
}

// 7. Bridge styleText in Node < 20.17 for svelte tooling
const styleTextFiles = [
  "../node_modules/@sveltejs/vite-plugin-svelte/src/utils/log.js",
  "../node_modules/@sveltejs/package/src/index.js",
  "../node_modules/@sveltejs/package/src/cli.js",
  "../node_modules/@sveltejs/package/src/validate.js",
];
for (const rel of styleTextFiles) {
  try {
    const p = new URL(rel, import.meta.url);
    if (fs.existsSync(p)) {
      const c = fs.readFileSync(p, "utf8");
      if (c.includes("import { styleText } from 'node:util';")) {
        fs.writeFileSync(
          p,
          c.replace(
            "import { styleText } from 'node:util';",
            "const styleText = (...args) => (args.length > 1 ? args[1] : (args[0] || ''));",
          ),
        );
      }
      if (c.includes("import { parseArgs, styleText } from 'node:util';")) {
        fs.writeFileSync(
          p,
          c.replace(
            "import { parseArgs, styleText } from 'node:util';",
            "import { parseArgs } from 'node:util'; const styleText = (...args) => (args.length > 1 ? args[1] : (args[0] || ''));",
          ),
        );
      }
    }
  } catch {
    // Ignore
  }
}

// 8. Bridge @vitejs/plugin-vue crypto.hash in Node < 21.7
try {
  const p = new URL("../node_modules/@vitejs/plugin-vue/dist/index.mjs", import.meta.url);
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, "utf8");
    if (c.includes('return crypto.hash("sha256", text, "hex").substring(0, 8);')) {
      fs.writeFileSync(
        p,
        c.replace(
          'return crypto.hash("sha256", text, "hex").substring(0, 8);',
          'return (crypto.hash ? crypto.hash("sha256", text, "hex") : crypto.createHash("sha256").update(text).digest("hex")).substring(0, 8);',
        ),
      );
    }
  }
} catch {
  // Ignore if @vitejs/plugin-vue not installed
}

// 9. Bridge @stryker-mutator/core ts-config-preprocessor to @typescript/typescript6
try {
  const p = new URL(
    "../node_modules/@stryker-mutator/core/dist/src/sandbox/ts-config-preprocessor.js",
    import.meta.url,
  );
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, "utf8");
    if (c.includes("await import('typescript')")) {
      fs.writeFileSync(
        p,
        c.replaceAll("await import('typescript')", "await import('@typescript/typescript6')"),
      );
    }
  }
} catch {
  // Ignore if @stryker-mutator/core not installed
}
