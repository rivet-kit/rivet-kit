#!/usr/bin/env node
import { execSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

console.log("\n📦 Starting Milestone 5: Blackbox Consumer & SSR Verification Suite...\n");

// 1. Check bundle budgets
console.log("--- Step 1: Checking bundle budgets ---");
const budgetResult = spawnSync("node", ["scripts/check-bundle-budgets.mjs"], { stdio: "inherit" });
if (budgetResult.status !== 0) {
  console.error("❌ Bundle budget check failed!");
  process.exit(1);
}

// 2. Tarball Packaging Integrity Check
console.log("\n--- Step 2: Tarball Packaging & Manifest Integrity Check ---");
const stagingDir = path.resolve("tests/blackbox/.tarballs");
if (fs.existsSync(stagingDir)) {
  fs.rmSync(stagingDir, { recursive: true, force: true });
}
fs.mkdirSync(stagingDir, { recursive: true });

const PACKAGES = ["core", "react", "vue3", "svelte", "astro", "solid"];

for (const pkg of PACKAGES) {
  const pkgDir = path.resolve(`packages/${pkg}`);
  console.log(`Packaging @rivet-kit/${pkg}...`);

  const packOut = execSync("npm pack --json", { cwd: pkgDir }).toString();
  const info = JSON.parse(packOut)[0];

  // Move tgz to staging
  const tgzName = info.filename;
  const srcTgz = path.join(pkgDir, tgzName);
  const destTgz = path.join(stagingDir, tgzName);
  fs.renameSync(srcTgz, destTgz);

  // Validate contents
  const files = info.files.map((f) => f.path);
  const hasStyle = files.some((f) => f.endsWith("style.css"));
  const hasDts = files.some((f) => f.endsWith(".d.ts"));
  const hasEntry = files.some((f) => f.endsWith("index.js") || f.endsWith("index.cjs"));

  if (!hasStyle) {
    throw new Error(`Tarball for @rivet-kit/${pkg} is missing style.css!`);
  }
  const leakedTestDts = files.filter((f) => /\.(test|spec)\.d\.ts$/.test(f));
  if (leakedTestDts.length > 0) {
    throw new Error(
      `Tarball for @rivet-kit/${pkg} leaked test .d.ts files: ${leakedTestDts.join(", ")}`,
    );
  }
  if (!hasDts && pkg !== "svelte" && pkg !== "astro") {
    throw new Error(`Tarball for @rivet-kit/${pkg} is missing declaration files!`);
  }
  if (!hasEntry && pkg !== "svelte" && pkg !== "astro") {
    throw new Error(`Tarball for @rivet-kit/${pkg} is missing main entrypoint!`);
  }

  console.log(
    `  ✅ @rivet-kit/${pkg} (${info.entryCount} files, ${(info.size / 1024).toFixed(1)} KB) passed integrity validation`,
  );
}

// 3. External Cleanroom Tarball Install Verification
console.log("\n--- Step 3: Isolated Cleanroom External Consumer Check ---");
const cleanroomResult = spawnSync("node", ["scripts/run-cleanroom-blackbox.mjs"], {
  stdio: "inherit",
});
if (cleanroomResult.status !== 0) {
  console.error("❌ Cleanroom external consumer verification failed!");
  process.exit(1);
}

// 4. Multi-Framework SSR Tests
console.log("\n--- Step 4: Multi-Framework SSR & Hydration Verification ---");
const ssrResult = spawnSync("node", ["tests/blackbox/ssr-runner.mjs"], { stdio: "inherit" });
if (ssrResult.status !== 0) {
  console.error("❌ SSR verification failed!");
  process.exit(1);
}

// 4. Zero-Tailwind Blackbox Playwright Test
console.log("\n--- Step 4: Zero-Tailwind Blackbox Playwright E2E ---");
const pwResult = spawnSync("npx", ["playwright", "test", "e2e/consumer.spec.ts"], {
  stdio: "inherit",
});
if (pwResult.status !== 0) {
  console.error("❌ Blackbox Playwright test failed!");
  process.exit(1);
}

// Cleanup staging tarballs
fs.rmSync(stagingDir, { recursive: true, force: true });

console.log("\n🎉 Milestone 5 Blackbox Consumer, SSR & Packaging Suite PASSED 100%!\n");
