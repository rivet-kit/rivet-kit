import type { IconName, IconToken } from "./icon.types";
import { tokenToName } from "./iconRegistry";
import { BASE_GLYPHS, type GlyphData, type GlyphElement, type SvgTag } from "./glyphs.base";
import { EXTENDED_GLYPHS } from "./glyphs.extended";

export type { SvgTag, GlyphElement, GlyphData };

/** Complete map of all 48 built-in Rivet Kit SVG icon glyph definitions. */
export const BUILTIN_GLYPHS: Record<IconName, GlyphData> = {
  ...BASE_GLYPHS,
  ...EXTENDED_GLYPHS,
} as Record<IconName, GlyphData>;

/** Returns true when `name` matches one of the 48 built-in icon glyph keys. */
export function isBuiltinGlyph(name?: string): name is IconName {
  return typeof name === "string" && Object.prototype.hasOwnProperty.call(BUILTIN_GLYPHS, name);
}

/** Resolves a semantic icon name or PrimeIcons-style token to its SVG glyph data. */
export function getGlyph(nameOrToken?: string): GlyphData {
  if (!nameOrToken) return BUILTIN_GLYPHS.fallback;
  if (isBuiltinGlyph(nameOrToken)) {
    return BUILTIN_GLYPHS[nameOrToken];
  }
  const mapped = tokenToName[nameOrToken as IconToken];
  if (mapped && isBuiltinGlyph(mapped)) {
    return BUILTIN_GLYPHS[mapped];
  }
  return BUILTIN_GLYPHS.fallback;
}
