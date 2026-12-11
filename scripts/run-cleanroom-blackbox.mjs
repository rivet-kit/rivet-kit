#!/usr/bin/env node
/**
 * External Cleanroom Blackbox Verification
 *
 * Installs packed `.tgz` tarballs into a fresh isolated temporary project
 * completely outside the monorepo to verify real consumer resolution for
 * ESM, CJS, CSS tokens, and clean TypeScript declarations.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const stagingDir = path.resolve("tests/blackbox/.tarballs");
const coreTgz = fs
  .readdirSync(stagingDir)
  .find((f) => f.startsWith("rivet-kit-core-") && f.endsWith(".tgz"));

if (!coreTgz) {
  throw new Error(`Could not find packed @rivet-kit/core tarball in ${stagingDir}`);
}

const cleanroomDir = fs.mkdtempSync(path.join(os.tmpdir(), "rivet-kit-cleanroom-"));
console.log(`\n🧪 Cleanroom Blackbox Project: ${cleanroomDir}`);

try {
  fs.writeFileSync(
    path.join(cleanroomDir, "package.json"),
    JSON.stringify(
      {
        name: "rivet-kit-cleanroom-consumer",
        version: "0.0.0",
        private: true,
        type: "module",
      },
      null,
      2,
    ),
  );

  const coreTarballPath = path.join(stagingDir, coreTgz);
  execSync(`npm install --no-audit --no-fund "${coreTarballPath}"`, {
    cwd: cleanroomDir,
    stdio: "pipe",
  });

  // 1. Verify ESM import in isolated cleanroom
  const esmScript = path.join(cleanroomDir, "verify-esm.mjs");
  fs.writeFileSync(
    esmScript,
    `
import {
  rivetPreset,
  formatCellValue,
  computeFloatingPosition,
  BUILTIN_GLYPHS,
  registerIcon,
  getRegisteredIcon,
  createToastStore,
  applyTheme,
} from "@rivet-kit/core";

if (!rivetPreset) throw new Error("Missing rivetPreset");
if (formatCellValue(["a", "b"]) !== "a, b") throw new Error("formatCellValue mismatch");
const pos = computeFloatingPosition(
  { top: 10, left: 10, bottom: 40, right: 110, width: 100, height: 30 },
  { top: 0, left: 0, bottom: 50, right: 100, width: 100, height: 50 },
  { width: 800, height: 600 },
);
if (pos.placement !== "bottom") throw new Error("computeFloatingPosition mismatch");
if (!BUILTIN_GLYPHS.check) throw new Error("Missing check glyph");
registerIcon("cleanroom-test", "M0 0L10 10");
if (!getRegisteredIcon("cleanroom-test")) throw new Error("registerIcon failed");
const store = createToastStore();
const id = store.add({ summary: "OK", life: 0 });
if (store.getItems().length !== 1) throw new Error("createToastStore add failed");
store.remove(id);
if (typeof applyTheme !== "function") throw new Error("Missing applyTheme");
console.log("  ✅ Cleanroom ESM import & runtime verification passed");
`,
  );
  execSync(`node "${esmScript}"`, { cwd: cleanroomDir, stdio: "inherit" });

  // 2. Verify CJS require() in isolated cleanroom
  const cjsScript = path.join(cleanroomDir, "verify-cjs.cjs");
  fs.writeFileSync(
    cjsScript,
    `
const core = require("@rivet-kit/core");
if (typeof core.formatCellValue !== "function" || typeof core.createToastStore !== "function") {
  throw new Error("CJS exports incomplete");
}
console.log("  ✅ Cleanroom CJS require() verification passed");
`,
  );
  execSync(`node "${cjsScript}"`, { cwd: cleanroomDir, stdio: "inherit" });

  // 3. Verify CSS assets & zero leaked test declarations
  const installedCore = path.join(cleanroomDir, "node_modules", "@rivet-kit", "core");
  const styleCss = fs.readFileSync(path.join(installedCore, "dist", "style.css"), "utf8");
  if (!styleCss.includes(":root") || !styleCss.includes('[data-theme="dark"]')) {
    throw new Error("Cleanroom style.css missing light/dark tokens");
  }
  if (styleCss.includes("@import ")) {
    throw new Error("Cleanroom style.css must not contain @import");
  }

  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });
  const leakedTests = walk(path.join(installedCore, "dist")).filter((f) =>
    /\.(test|spec)\.d\.ts$/.test(f),
  );
  if (leakedTests.length > 0) {
    throw new Error(`Leaked test declaration files in tarball: ${leakedTests.join(", ")}`);
  }

  console.log("  ✅ Cleanroom CSS & declaration integrity passed (0 leaked test .d.ts files)");
} finally {
  fs.rmSync(cleanroomDir, { recursive: true, force: true });
}
