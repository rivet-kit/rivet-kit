#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

console.log("\n📦 Checking Bundle Budgets...\n");

const BUDGETS = {
  core: { jsMaxKb: 25, cssMaxKb: 100 },
  react: { jsMaxKb: 120, cssMaxKb: 100 },
  vue3: { jsMaxKb: 130, cssMaxKb: 100 },
  svelte: { jsMaxKb: 25, cssMaxKb: 100 },
  astro: { jsMaxKb: 25, cssMaxKb: 100 },
  solid: { jsMaxKb: 120, cssMaxKb: 100 },
};

let hasErrors = false;

for (const [pkg, budget] of Object.entries(BUDGETS)) {
  const distDir = path.resolve(`packages/${pkg}/dist`);
  if (!fs.existsSync(distDir)) {
    console.error(`❌ Dist directory missing for @rivet-kit/${pkg}`);
    hasErrors = true;
    continue;
  }

  const jsFile = path.join(distDir, "index.js");
  const cssFile = path.join(distDir, "style.css");

  if (fs.existsSync(jsFile)) {
    const rawJs = fs.readFileSync(jsFile);
    const jsKb = rawJs.length / 1024;
    const gzKb = zlib.gzipSync(rawJs).length / 1024;
    if (jsKb > budget.jsMaxKb) {
      console.error(
        `❌ @rivet-kit/${pkg} index.js (${jsKb.toFixed(2)} KB) exceeds budget (${budget.jsMaxKb} KB)`,
      );
      hasErrors = true;
    } else {
      console.log(
        `✅ @rivet-kit/${pkg} index.js: ${jsKb.toFixed(2)} KB (gzip: ${gzKb.toFixed(2)} KB) <= ${budget.jsMaxKb} KB`,
      );
    }
  }

  if (fs.existsSync(cssFile)) {
    const rawCss = fs.readFileSync(cssFile);
    const cssKb = rawCss.length / 1024;
    const gzKb = zlib.gzipSync(rawCss).length / 1024;
    if (cssKb > budget.cssMaxKb) {
      console.error(
        `❌ @rivet-kit/${pkg} style.css (${cssKb.toFixed(2)} KB) exceeds budget (${budget.cssMaxKb} KB)`,
      );
      hasErrors = true;
    } else {
      console.log(
        `✅ @rivet-kit/${pkg} style.css: ${cssKb.toFixed(2)} KB (gzip: ${gzKb.toFixed(2)} KB) <= ${budget.cssMaxKb} KB`,
      );
    }
  }
}

if (hasErrors) {
  console.error("\n❌ Bundle budget check failed!\n");
  process.exit(1);
} else {
  console.log("\n🎉 All bundle budgets passed!\n");
}
