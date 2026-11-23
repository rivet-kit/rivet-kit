#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

console.log("\n🌐 Running Multi-Framework SSR, CJS & Alias Verification...\n");

// Ensure pure Node environment without window/document
assert.equal(
  typeof globalThis.window,
  "undefined",
  "Expected window to be undefined in pure Node SSR",
);
assert.equal(
  typeof globalThis.document,
  "undefined",
  "Expected document to be undefined in pure Node SSR",
);

const manifest = JSON.parse(fs.readFileSync(path.resolve("rivet-kit-manifest.json"), "utf8"));

function getSampleProps(name) {
  switch (name) {
    case "HfIcon":
      return { name: "check" };
    case "AppNavbar":
      return { brandName: "Rivet", links: [{ label: "Home", href: "/" }] };
    case "AppFooter":
      return {
        brandName: "Rivet",
        columns: [{ title: "Col", links: [{ label: "Docs", href: "/docs" }] }],
      };
    case "DataTable":
      return {
        value: [{ id: 1, name: "Alpha" }],
        columns: [{ field: "name", header: "Name" }],
      };
    case "DataView":
      return { value: [{ id: 1, name: "Alpha" }] };
    case "Carousel":
      return { value: ["Slide 1", "Slide 2"] };
    case "Steps":
      return { model: [{ label: "Step 1" }] };
    case "Timeline":
      return { value: [{ status: "Done" }] };
    case "Breadcrumb":
      return { model: [{ label: "Home", url: "/" }] };
    case "Menu":
      return { model: [{ label: "Item 1" }] };
    case "Select":
    case "MultiSelect":
      return { options: [{ label: "Opt 1", value: "1" }] };
    case "Dialog":
    case "Drawer":
      return { visible: true, header: "Modal" };
    case "StatsCard":
      return { label: "Users", value: "100" };
    case "Image":
      return { src: "/test.png", alt: "Test" };
    default:
      return {};
  }
}

function toRkAlias(name) {
  if (name === "AppFooter") return "RkFooter";
  if (name === "AppNavbar") return "RkNavbar";
  if (name === "HfIcon") return "RkIcon";
  return `Rk${name}`;
}

// 1. Core Tokens & Icons in pure Node SSR
console.log("Testing @rivet-kit/core in Node SSR...");
const core = await import("../../packages/core/dist/index.js");
assert.ok(core.BUILTIN_GLYPHS, "Core BUILTIN_GLYPHS must be exported");
assert.ok(core.getGlyph("check"), "Core getGlyph must resolve in Node");
assert.equal(core.tokenToName["nav.theme.light"], "sun");
console.log("  ✅ Core SSR safe");

// 2. React SSR (all 48 components + Rk* aliases)
console.log("Testing @rivet-kit/react in Node SSR across all 48 components...");
const React = (await import("react")).default;
const { renderToString: reactRender } = await import("react-dom/server");
const reactPkg = await import("../../packages/react/dist/index.js");

const reactButtonHtml = reactRender(
  React.createElement(reactPkg.Button, {
    label: "React SSR Button",
    severity: "primary",
    icon: "check",
  }),
);
assert.ok(reactButtonHtml.includes("hf-btn"), "React Button must render hf-btn class");
assert.ok(
  reactButtonHtml.includes("hf-btn--primary"),
  "React Button must render severity modifier",
);
assert.ok(reactButtonHtml.includes("React SSR Button"), "React Button must render label");

const reactBadgeHtml = reactRender(
  React.createElement(reactPkg.Badge, {
    value: "42",
    severity: "success",
  }),
);
assert.ok(reactBadgeHtml.includes("hf-badge"), "React Badge must render hf-badge");
assert.ok(reactBadgeHtml.includes("42"), "React Badge must render value");

for (const { name } of manifest.components) {
  const Comp = reactPkg[name];
  const RkComp = reactPkg[toRkAlias(name)];
  assert.ok(Comp, `@rivet-kit/react must export ${name}`);
  assert.ok(RkComp, `@rivet-kit/react must export ${toRkAlias(name)}`);
  reactRender(React.createElement(Comp, getSampleProps(name)));
}
console.log(`  ✅ React SSR safe (${manifest.components.length} components + Rk* aliases)`);

// 3. Vue 3 SSR (all 48 components + Rk* aliases)
console.log("Testing @rivet-kit/vue3 in Node SSR across all 48 components...");
const { createSSRApp, h } = await import("vue");
const { renderToString: vueRender } = await import("vue/server-renderer");
const vuePkg = await import("../../packages/vue3/dist/index.js");

const vueApp = createSSRApp(vuePkg.Button, {
  label: "Vue SSR Button",
  severity: "danger",
  icon: "check",
});
const vueButtonHtml = await vueRender(vueApp);
assert.ok(vueButtonHtml.includes("hf-btn"), "Vue Button must render hf-btn class");
assert.ok(vueButtonHtml.includes("hf-btn--danger"), "Vue Button must render severity modifier");
assert.ok(vueButtonHtml.includes("Vue SSR Button"), "Vue Button must render label");

for (const { name } of manifest.components) {
  const Comp = vuePkg[name];
  const RkComp = vuePkg[toRkAlias(name)];
  assert.ok(Comp, `@rivet-kit/vue3 must export ${name}`);
  assert.ok(RkComp, `@rivet-kit/vue3 must export ${toRkAlias(name)}`);
  await vueRender(createSSRApp({ render: () => h(Comp, getSampleProps(name)) }));
}
console.log(`  ✅ Vue 3 SSR safe (${manifest.components.length} components + Rk* aliases)`);

// 4. Solid SSR (all 48 components + Rk* aliases)
console.log("Testing @rivet-kit/solid in Node SSR across all 48 components...");
const { renderToString: solidRender } = await import("solid-js/web");
const solidPkg = await import("../../packages/solid/dist/server.js");

const solidButtonHtml = solidRender(() =>
  solidPkg.Button({
    label: "Solid SSR Button",
    severity: "warn",
    icon: "check",
  }),
);
assert.ok(solidButtonHtml.includes("hf-btn"), "Solid Button must render hf-btn class");
assert.ok(solidButtonHtml.includes("hf-btn--warn"), "Solid Button must render severity modifier");
assert.ok(solidButtonHtml.includes("Solid SSR Button"), "Solid Button must render label");

for (const { name } of manifest.components) {
  const Comp = solidPkg[name];
  const RkComp = solidPkg[toRkAlias(name)];
  assert.ok(Comp, `@rivet-kit/solid must export ${name}`);
  assert.ok(RkComp, `@rivet-kit/solid must export ${toRkAlias(name)}`);
  solidRender(() => Comp(getSampleProps(name)));
}
console.log(`  ✅ Solid SSR safe (${manifest.components.length} components + Rk* aliases)`);

// 5. CommonJS require() verification
console.log("Testing CommonJS require() entrypoints...");
const require = createRequire(import.meta.url);
const cjsTargets = [
  ["@rivet-kit/core", "../../packages/core/dist/index.cjs"],
  ["@rivet-kit/react", "../../packages/react/dist/index.cjs"],
  ["@rivet-kit/vue3", "../../packages/vue3/dist/index.cjs"],
  ["@rivet-kit/solid (SSR)", "../../packages/solid/dist/server.cjs"],
];
for (const [label, relPath] of cjsTargets) {
  const mod = require(relPath);
  assert.ok(mod && Object.keys(mod).length > 0, `${label} CJS module must export symbols`);
  if (label !== "@rivet-kit/core") {
    assert.ok(mod.Button && mod.RkButton, `${label} CJS must export Button & RkButton`);
  }
  console.log(`  ✅ ${label} CJS require() OK (${Object.keys(mod).length} exports)`);
}

console.log("\n🎉 All Multi-Framework SSR, CJS & Alias Tests Passed (144/144 renders)!\n");
