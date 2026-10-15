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
