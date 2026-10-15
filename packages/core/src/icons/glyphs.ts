import type { IconName, IconToken } from "./icon.types";
import { tokenToName } from "./iconRegistry";
import { BASE_GLYPHS, type GlyphData, type GlyphElement, type SvgTag } from "./glyphs.base";
import { EXTENDED_GLYPHS } from "./glyphs.extended";

export type { SvgTag, GlyphElement, GlyphData };

export const BUILTIN_GLYPHS: Record<IconName, GlyphData> = {
  ...BASE_GLYPHS,
  ...EXTENDED_GLYPHS,
} as Record<IconName, GlyphData>;

export function isBuiltinGlyph(name?: string): name is IconName {
  return typeof name === "string" && Object.prototype.hasOwnProperty.call(BUILTIN_GLYPHS, name);
}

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
