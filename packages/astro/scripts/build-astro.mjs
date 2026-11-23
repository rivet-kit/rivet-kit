import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

// 1. Emit TypeScript declaration and JS files
execSync("npx tsc -p tsconfig.build.json", { stdio: "inherit" });

// 2. Copy .astro components and .css files to dist
function copyAssets(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const item of fs.readdirSync(src)) {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    if (fs.statSync(srcPath).isDirectory()) {
      if (item !== "__tests__") {
        copyAssets(srcPath, destPath);
      }
    } else if (item.endsWith(".astro") || item.endsWith(".css")) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyAssets("src", "dist");

// Preserve Astro ambient module declarations for downstream TS consumers
const envDtsSrc = path.resolve("src/env.d.ts");
const envDtsDist = path.resolve("dist/env.d.ts");
if (fs.existsSync(envDtsSrc)) {
  fs.copyFileSync(envDtsSrc, envDtsDist);
  const indexDtsPath = path.resolve("dist/index.d.ts");
  if (fs.existsSync(indexDtsPath)) {
    const existing = fs.readFileSync(indexDtsPath, "utf8");
    if (!existing.includes("./env.d.ts")) {
      fs.writeFileSync(indexDtsPath, `/// <reference path="./env.d.ts" />\n${existing}`, "utf8");
    }
  }
}

// 3. Copy compiled core CSS to dist/style.css and dist/theme.css
const coreCssPath = path.resolve("../core/dist/style.css");
if (fs.existsSync(coreCssPath)) {
  fs.copyFileSync(coreCssPath, path.resolve("dist/style.css"));
}
const coreThemePath = path.resolve("../core/dist/theme.css");
if (fs.existsSync(coreThemePath)) {
  fs.copyFileSync(coreThemePath, path.resolve("dist/theme.css"));
}
