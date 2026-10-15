import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { rivetPreset } from "../theme/rivetPreset";
import { APP_BREAKPOINTS } from "../theme/theme.types";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe("Theme Tokens & CSS Specifications", () => {
  const themeCssPath = path.resolve(__dirname, "../theme.css");
  const themeDarkPath = path.resolve(__dirname, "../theme-dark.css");
  const themeCssContent =
    fs.readFileSync(themeCssPath, "utf-8") + "\n" + fs.readFileSync(themeDarkPath, "utf-8");

  it("exports valid TypeScript theme preset with full primary color scale", () => {
    expect(rivetPreset.name).toBe("rivet");
    expect(rivetPreset.colors.primary[500]).toBe("#3a9153");
    expect(rivetPreset.colors.surface.light).toBe("#ffffff");
    expect(rivetPreset.colors.surface.dark).toBe("#0c1a10");
  });

  it("exports standard responsive breakpoint thresholds", () => {
    expect(APP_BREAKPOINTS.sm).toBe(640);
    expect(APP_BREAKPOINTS.md).toBe(768);
    expect(APP_BREAKPOINTS.lg).toBe(1024);
    expect(APP_BREAKPOINTS.xl).toBe(1280);
    expect(APP_BREAKPOINTS["2xl"]).toBe(1536);
  });

  it("defines foundational color scales in theme.css", () => {
    const scales = ["forest", "vapor", "sage"];
    const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

    for (const scale of scales) {
      for (const shade of shades) {
        expect(themeCssContent).toContain(`--color-${scale}-${shade}:`);
      }
    }
  });

  it("defines all canonical semantic severity tokens in theme.css", () => {
    const severities = ["primary", "secondary", "success", "info", "warn", "danger", "contrast"];
    const variants = ["", "-hover", "-active", "-subtle", "-fg", "-border"];

    for (const sev of severities) {
      for (const variant of variants) {
        const token = `--color-${sev}${variant}:`;
        expect(themeCssContent).toContain(token);
      }
    }
  });

  it("defines dark mode overrides in theme.css", () => {
    expect(themeCssContent).toContain('[data-theme="dark"]');
    expect(themeCssContent).toContain(":root.dark");

    // Dark mode surface & text overrides
    expect(themeCssContent).toContain("--color-surface-ground: #07120a;");
    expect(themeCssContent).toContain("--color-text-primary: #e2f0e6;");
  });

  it("defines radii, typography, shadows, and z-index tokens in theme.css", () => {
    expect(themeCssContent).toContain("--font-sans:");
    expect(themeCssContent).toContain("--font-mono:");
    expect(themeCssContent).toContain("--radius-sm:");
    expect(themeCssContent).toContain("--radius-md:");
    expect(themeCssContent).toContain("--radius-full:");
    expect(themeCssContent).toContain("--shadow-card:");
    expect(themeCssContent).toContain("--shadow-overlay:");
    expect(themeCssContent).toContain("--z-modal:");
    expect(themeCssContent).toContain("--z-toast:");
  });
});
