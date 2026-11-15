#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { readFileSync, rmSync, existsSync } from "node:fs";
import { resolve } from "node:path";

console.log("\n🧪 Running Stryker Mutation Testing Gate (Target: >= 85%)...\n");

// Clean any stale temporary stryker artifacts
if (existsSync(".stryker-tmp")) {
  rmSync(".stryker-tmp", { recursive: true, force: true });
}

const strykerBin = resolve("node_modules/.bin/stryker");
const result = spawnSync(strykerBin, ["run"], {
  stdio: "inherit",
  env: process.env,
});

if (existsSync(".stryker-tmp")) {
  rmSync(".stryker-tmp", { recursive: true, force: true });
}

if (result.status !== 0) {
  console.error("\n❌ Mutation testing failed or fell below the required threshold!\n");
  process.exit(result.status ?? 1);
}

console.log("\n✅ Stryker Mutation Testing Passed with score >= 85%!\n");
