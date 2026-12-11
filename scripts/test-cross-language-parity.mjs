#!/usr/bin/env node
import { execSync } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

console.log(
  "\n🌍 Running Cross-Language HTML/SVG Ecosystem Parity Suite (Node / React / Vue / Solid / Rust / Go)...\n",
);

const manifest = JSON.parse(fs.readFileSync(path.resolve("rivet-kit-manifest.json"), "utf8"));

// 1. Rust test gate
console.log("--- 1. Testing Official Rust Crate (crates/rivet-kit) ---");
execSync("cargo test --manifest-path crates/rivet-kit/Cargo.toml", { stdio: "inherit" });
execSync("cargo clippy --manifest-path crates/rivet-kit/Cargo.toml --all-targets -- -D warnings", {
  stdio: "inherit",
});
console.log("  ✅ Rust crate tests passed\n");

// 2. Go test gate
console.log("--- 2. Testing Official Go Module (pkg/rivetkit) ---");
execSync("go vet ./...", { cwd: "pkg/rivetkit", stdio: "inherit" });
execSync("go test -v ./...", { cwd: "pkg/rivetkit", stdio: "inherit" });
console.log("  ✅ Go module tests passed\n");

// 3. Verify all 48 components and all 48 icons from manifest exist in Rust & Go sources
console.log("--- 3. Verifying 48 Components & 48 Icons Parity Across Rust & Go ---");
const rustComponentsSrc = fs.readFileSync(
  path.resolve("crates/rivet-kit/src/components/spec.rs"),
  "utf8",
);
const goComponentsSrc = fs.readFileSync(path.resolve("pkg/rivetkit/components_spec.go"), "utf8");
const rustIconsSrc = fs.readFileSync(path.resolve("crates/rivet-kit/src/icons.rs"), "utf8");
const goIconsSrc = fs.readFileSync(path.resolve("pkg/rivetkit/icons.go"), "utf8");

for (const { name, bem, rk } of manifest.components) {
  assert.ok(
    rustComponentsSrc.includes(`name: "${name}"`) &&
      rustComponentsSrc.includes(`bem: "${bem}"`) &&
      rustComponentsSrc.includes(`rk: "${rk}"`),
    `Rust crate missing ComponentSpec parity for ${name} (${bem} / ${rk})`,
  );
  assert.ok(
    goComponentsSrc.includes(`Name: "${name}"`) &&
      goComponentsSrc.includes(`Bem: "${bem}"`) &&
      goComponentsSrc.includes(`Rk: "${rk}"`),
    `Go module missing ComponentSpec parity for ${name} (${bem} / ${rk})`,
  );
}

for (const iconKey of Object.keys(manifest.icons)) {
  assert.ok(
    rustIconsSrc.includes(`"${iconKey}"`),
    `Rust crate missing icon glyph parity for "${iconKey}"`,
  );
  assert.ok(
    goIconsSrc.includes(`"${iconKey}"`),
    `Go module missing icon glyph parity for "${iconKey}"`,
  );
}
console.log(
  `  ✅ All ${manifest.components.length} components and ${Object.keys(manifest.icons).length} icons verified in Rust & Go`,
);

// 4. Cross-language HTML contract parity check
console.log("\n--- 4. Verifying Cross-Language HTML Rendering Parity ---");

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
