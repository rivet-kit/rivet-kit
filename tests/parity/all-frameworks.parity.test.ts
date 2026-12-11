// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

const repoRoot = path.resolve(__dirname, "../..");
const manifest = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "rivet-kit-manifest.json"), "utf8"),
);

function toRkAlias(name: string): string {
  if (name === "AppFooter") return "RkFooter";
  if (name === "AppNavbar") return "RkNavbar";
  if (name === "HfIcon") return "RkIcon";
  return `Rk${name}`;
}

describe("7-Ecosystem All-Frameworks API, Design Token & Contract Parity", () => {
  it("exports all 48 canonical components, Rk* aliases, and core icon helpers across all 5 web adapters", async () => {
    const core = await import(path.join(repoRoot, "packages/core/dist/index.js"));
    const reactPkg = await import(path.join(repoRoot, "packages/react/dist/index.js"));
    const vuePkg = await import(path.join(repoRoot, "packages/vue3/dist/index.js"));
    const solidPkg = await import(path.join(repoRoot, "packages/solid/dist/server.js"));

    const svelteIndexSrc = fs.readFileSync(
      path.join(repoRoot, "packages/svelte/dist/index.js"),
      "utf8",
    );
    const astroIndexSrc = fs.readFileSync(
      path.join(repoRoot, "packages/astro/dist/index.js"),
      "utf8",
    );

    const iconHelpers = [
      "registerIcons",
      "registerIcon",
      "getGlyph",
      "BUILTIN_GLYPHS",
      "tokenToName",
    ];

    // Core helpers present on Core + React + Vue 3 + Solid + re-exported by Svelte & Astro
    for (const helper of iconHelpers) {
      expect(core[helper], `@rivet-kit/core missing ${helper}`).toBeDefined();
      expect(reactPkg[helper], `@rivet-kit/react missing ${helper}`).toBeDefined();
      expect(vuePkg[helper], `@rivet-kit/vue3 missing ${helper}`).toBeDefined();
      expect(solidPkg[helper], `@rivet-kit/solid missing ${helper}`).toBeDefined();
    }
    expect(svelteIndexSrc).toContain('export * from "@rivet-kit/core"');
    expect(astroIndexSrc).toContain('export * from "@rivet-kit/core"');

    // Interactive toast store parity across React, Vue 3, Svelte 5, SolidJS
    const svelteToastStore = await import(
      path.join(repoRoot, "packages/svelte/dist/toastStore.js")
    );
    for (const [label, mod] of [
      ["React", reactPkg],
      ["Vue3", vuePkg],
      ["SolidJS", solidPkg],
      ["Svelte5", svelteToastStore],
    ] as const) {
      expect(typeof mod.useToast, `${label} missing useToast()`).toBe("function");
      expect(mod.toastStore, `${label} missing toastStore`).toBeDefined();
      const api = mod.useToast();
      expect(typeof api.add).toBe("function");
      expect(typeof api.remove).toBe("function");
      expect(typeof api.clear).toBe("function");
    }
    expect(svelteIndexSrc).toContain("useToast");
    expect(svelteIndexSrc).toContain("toastStore");

    // All 48 canonical components and 48 Rk* aliases exported across all 5 web adapters
    for (const { name } of manifest.components) {
      const rkName = toRkAlias(name);
      expect(reactPkg[name], `@rivet-kit/react missing ${name}`).toBeDefined();
      expect(reactPkg[rkName], `@rivet-kit/react missing ${rkName}`).toBeDefined();

      expect(vuePkg[name], `@rivet-kit/vue3 missing ${name}`).toBeDefined();
      expect(vuePkg[rkName], `@rivet-kit/vue3 missing ${rkName}`).toBeDefined();

      expect(solidPkg[name], `@rivet-kit/solid missing ${name}`).toBeDefined();
      expect(solidPkg[rkName], `@rivet-kit/solid missing ${rkName}`).toBeDefined();

      expect(svelteIndexSrc, `@rivet-kit/svelte missing ${name}`).toMatch(
        new RegExp(`\\bas ${name}\\b`),
      );
      expect(svelteIndexSrc, `@rivet-kit/svelte missing ${rkName}`).toMatch(
        new RegExp(`\\bas ${rkName}\\b`),
      );

      expect(astroIndexSrc, `@rivet-kit/astro missing ${name}`).toMatch(
        new RegExp(`\\bas ${name}\\b`),
      );
      expect(astroIndexSrc, `@rivet-kit/astro missing ${rkName}`).toMatch(
        new RegExp(`\\bas ${rkName}\\b`),
      );
    }
  });

  it("ensures every ecosystem package ships self-contained light/dark CSS tokens and BEM rules", () => {
    const cssTargets = [
      "packages/core/dist/style.css",
      "packages/react/dist/style.css",
      "packages/vue3/dist/style.css",
      "packages/svelte/dist/style.css",
      "packages/astro/dist/style.css",
      "packages/solid/dist/style.css",
      "crates/rivet-kit/assets/style.css",
      "pkg/rivetkit/assets/style.css",
    ];

    for (const relPath of cssTargets) {
      const css = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
      expect(css, `${relPath} missing :root color tokens`).toContain("--color-primary:");
      expect(css, `${relPath} missing dark mode selector`).toMatch(/\[data-theme=["']?dark["']?\]/);
      expect(css, `${relPath} missing high-level --hf-* tokens`).toContain("--hf-card-bg:");
      expect(css, `${relPath} must not contain raw @import`).not.toContain("@import ");
    }
  });

  it("ensures Rust and Go ecosystems map all 48 components to identical hf-*/rk-* BEM contracts", () => {
    const rustSrc = fs.readFileSync(
      path.join(repoRoot, "crates/rivet-kit/src/components/spec.rs"),
      "utf8",
    );
    const goSrc = fs.readFileSync(path.join(repoRoot, "pkg/rivetkit/components_spec.go"), "utf8");
    const coreStyle = fs.readFileSync(path.join(repoRoot, "packages/core/dist/style.css"), "utf8");

    for (const { name, bem, rk } of manifest.components) {
      expect(rustSrc, `Rust missing ${name}`).toContain(`name: "${name}"`);
      expect(rustSrc, `Rust missing ${bem}`).toContain(`bem: "${bem}"`);
      expect(rustSrc, `Rust missing ${rk}`).toContain(`rk: "${rk}"`);

      expect(goSrc, `Go missing ${name}`).toContain(`Name: "${name}"`);
      expect(goSrc, `Go missing ${bem}`).toContain(`Bem: "${bem}"`);
      expect(goSrc, `Go missing ${rk}`).toContain(`Rk: "${rk}"`);
    }

    // Core stylesheet defines shared BEM component rules for aligned primitives
    for (const selector of [
      ".hf-badge",
      ".rk-badge",
      ".hf-card",
      ".rk-card",
      ".hf-stats-card",
      ".rk-stats-card",
      ".hf-footer",
      ".rk-footer",
      ".hf-navbar",
      ".rk-navbar",
      ".hf-toast-container",
      ".rk-toast-container",
      ".hf-slider__track",
      ".rk-slider__track",
      ".hf-slider__range",
      ".rk-slider__range",
      ".hf-data-table__sort-btn",
      ".rk-data-table__sort-btn",
    ]) {
      expect(coreStyle, `Core style.css missing ${selector}`).toContain(selector);
    }
  });

  it("pins @rivet-kit/core to a real semver range and configures public npm publishing (#37, #38)", () => {
    for (const pkg of ["core", "react", "vue3", "svelte", "astro", "solid"]) {
      const pkgJson = JSON.parse(
        fs.readFileSync(path.join(repoRoot, `packages/${pkg}/package.json`), "utf8"),
      );
      expect(pkgJson.publishConfig?.access, `@rivet-kit/${pkg} publishConfig.access`).toBe(
        "public",
      );
      if (pkg !== "core") {
        const coreRange = pkgJson.dependencies?.["@rivet-kit/core"];
        expect(coreRange, `@rivet-kit/${pkg} missing @rivet-kit/core dep`).toBeTruthy();
        expect(coreRange, `@rivet-kit/${pkg} must not use "*" range`).not.toBe("*");
      }
    }
  });
});
