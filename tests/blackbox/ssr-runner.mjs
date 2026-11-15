#!/usr/bin/env node
import assert from "node:assert/strict";

console.log("\n🌐 Running Multi-Framework SSR & Node Hydration Verification...\n");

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

// 1. Core Tokens & Icons in pure Node SSR
console.log("Testing @rivet-kit/core in Node SSR...");
const core = await import("../../packages/core/dist/index.js");
assert.ok(core.BUILTIN_GLYPHS, "Core BUILTIN_GLYPHS must be exported");
assert.ok(core.getGlyph("check"), "Core getGlyph must resolve in Node");
assert.equal(core.tokenToName["nav.theme.light"], "sun");
console.log("  ✅ Core SSR safe");

// 2. React SSR
console.log("Testing @rivet-kit/react in Node SSR...");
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
console.log("  ✅ React SSR safe");

// 3. Vue 3 SSR
console.log("Testing @rivet-kit/vue3 in Node SSR...");
const { createSSRApp } = await import("vue");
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
console.log("  ✅ Vue 3 SSR safe");

// 4. Solid SSR
console.log("Testing @rivet-kit/solid in Node SSR...");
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
console.log("  ✅ Solid SSR safe");

console.log("\n🎉 All Multi-Framework SSR Tests Passed (Zero DOM Crashes)!\n");
