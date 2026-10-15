import { describe, expect, it } from "vitest";
import { BUILTIN_GLYPHS, getGlyph, isBuiltinGlyph } from "./glyphs";

describe("icons/glyphs", () => {
  it("defines all 48 canonical glyphs in BUILTIN_GLYPHS", () => {
    const keys = Object.keys(BUILTIN_GLYPHS);
    expect(keys.length).toBeGreaterThanOrEqual(48);
    expect(BUILTIN_GLYPHS.sun).toBeDefined();
    expect(BUILTIN_GLYPHS.moon).toBeDefined();
    expect(BUILTIN_GLYPHS.palette).toBeDefined();
    expect(BUILTIN_GLYPHS.fallback).toBeDefined();
  });

  it("checks whether a name is a built-in glyph", () => {
    expect(isBuiltinGlyph("sun")).toBe(true);
    expect(isBuiltinGlyph("moon")).toBe(true);
    expect(isBuiltinGlyph("non-existent-glyph")).toBe(false);
    expect(isBuiltinGlyph(undefined)).toBe(false);
  });

  it("retrieves glyph by name or token", () => {
    const sunGlyph = getGlyph("sun");
    expect(sunGlyph).toBe(BUILTIN_GLYPHS.sun);
    expect(sunGlyph.elements.length).toBeGreaterThan(0);

    const lightTokenGlyph = getGlyph("nav.theme.light");
    expect(lightTokenGlyph).toBe(BUILTIN_GLYPHS.sun);

    const darkTokenGlyph = getGlyph("nav.theme.dark");
    expect(darkTokenGlyph).toBe(BUILTIN_GLYPHS.moon);

    const fallback = getGlyph("unknown.glyph.name");
    expect(fallback).toBe(BUILTIN_GLYPHS.fallback);

    const emptyFallback = getGlyph(undefined);
    expect(emptyFallback).toBe(BUILTIN_GLYPHS.fallback);
  });
});
