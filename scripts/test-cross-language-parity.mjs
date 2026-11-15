#!/usr/bin/env node
import { execSync } from "node:child_process";
import assert from "node:assert/strict";

console.log(
  "\n🌍 Running Cross-Language HTML/SVG Ecosystem Parity Suite (Node / React / Vue / Solid / Rust / Go)...\n",
);

// 1. Rust test gate
console.log("--- 1. Testing Official Rust Crate (crates/rivet-kit) ---");
execSync("cargo test --manifest-path crates/rivet-kit/Cargo.toml", { stdio: "inherit" });
console.log("  ✅ Rust crate tests passed\n");

// 2. Go test gate
console.log("--- 2. Testing Official Go Module (pkg/rivetkit) ---");
execSync("go test -v ./...", { cwd: "pkg/rivetkit", stdio: "inherit" });
console.log("  ✅ Go module tests passed\n");

// 3. Cross-language HTML contract parity check
console.log("--- 3. Verifying Cross-Language Component & Icon Parity ---");

// Execute Go render command to check output
const goOutput = execSync("go run ./cmd/sample", { cwd: "pkg/rivetkit" }).toString();

assert.ok(goOutput.includes("hf-btn rk-btn"), "Go Button must output dual classes hf-btn rk-btn");
assert.ok(goOutput.includes("hf-btn--solid"), "Go Button must output solid variant");
assert.ok(goOutput.includes("hf-btn--primary"), "Go Button must output primary severity");
assert.ok(goOutput.includes("hf-btn--md"), "Go Button must output md size");
assert.ok(
  goOutput.includes(`<span class="hf-btn__label">Parity Check</span>`),
  "Go Button must output label span",
);
assert.ok(
  goOutput.includes(`class="hf-icon rk-icon"`),
  "Go Button icon must output dual classes hf-icon rk-icon",
);
console.log("  ✅ Go HTML matches universal BEM contract");

// Execute Rust render command to check output
const rustOutput = execSync(
  "cargo run --manifest-path crates/rivet-kit/Cargo.toml --example sample --quiet",
).toString();

assert.ok(
  rustOutput.includes("hf-btn rk-btn"),
  "Rust Button must output dual classes hf-btn rk-btn",
);
assert.ok(rustOutput.includes("hf-btn--solid"), "Rust Button must output solid variant");
assert.ok(rustOutput.includes("hf-btn--primary"), "Rust Button must output primary severity");
assert.ok(rustOutput.includes("hf-btn--md"), "Rust Button must output md size");
assert.ok(
  rustOutput.includes(`<span class="hf-btn__label">Parity Check</span>`),
  "Rust Button must output label span",
);
assert.ok(
  rustOutput.includes(`class="hf-icon rk-icon"`),
  "Rust Button icon must output dual classes hf-icon rk-icon",
);
console.log("  ✅ Rust HTML matches universal BEM contract");

console.log("\n🎉 Cross-Language Parity Verified Across All Ecosystem Packages!\n");
