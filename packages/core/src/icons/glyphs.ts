import type { IconName, IconToken } from "./icon.types";
import { tokenToName } from "./iconRegistry";

export type SvgTag = "path" | "circle" | "rect";

export interface GlyphElement {
  tag: SvgTag;
  attrs: Record<string, string | number>;
}

export interface GlyphData {
  viewBox?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number | string;
  strokeLinecap?: "round" | "butt" | "square" | "inherit";
  strokeLinejoin?: "round" | "miter" | "bevel" | "inherit";
  elements: GlyphElement[];
}

export const BUILTIN_GLYPHS: Record<IconName, GlyphData> = {
  sun: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 4.2 } },
      {
        tag: "path",
        attrs: {
          d: "M12 2.8v2.3M12 18.9v2.3M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.3M18.9 12h2.3M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7",
        },
      },
    ],
  },
  moon: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M15.5 2.8a9.2 9.2 0 1 0 5.7 15.9A8.5 8.5 0 0 1 15.5 2.8z" } },
    ],
  },
  palette: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      {
        tag: "path",
        attrs: {
          d: "M12 3.2a8.8 8.8 0 1 0 0 17.6h1.1a2.4 2.4 0 0 0 0-4.8h-1a1.8 1.8 0 0 1 0-3.6h2.1a6 6 0 0 0 0-12H12z",
        },
      },
      { tag: "circle", attrs: { cx: 7.8, cy: 9, r: 1, fill: "currentColor", stroke: "none" } },
      { tag: "circle", attrs: { cx: 10.7, cy: 7.2, r: 1, fill: "currentColor", stroke: "none" } },
      { tag: "circle", attrs: { cx: 14, cy: 7.1, r: 1, fill: "currentColor", stroke: "none" } },
    ],
  },
  menu: {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    fill: "none",
    elements: [{ tag: "path", attrs: { d: "M4 7.5h16M4 12h16M4 16.5h16" } }],
  },
  user: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 12, cy: 8.3, r: 3.1 } },
      { tag: "path", attrs: { d: "M5.4 19.5a6.6 6.6 0 0 1 13.2 0" } },
    ],
  },
  heart: {
    fill: "currentColor",
    stroke: "none",
    elements: [
      {
        tag: "path",
        attrs: {
          d: "M12 20.8c-4.7-3.7-7.5-6.3-7.5-9.7A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 3.3c0 3.4-2.8 6-7.5 9.7z",
        },
      },
    ],
  },
  book: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M5.5 4.5h9.3a3 3 0 0 1 3 3V19H8.5a3 3 0 0 0-3 3V4.5z" } },
      { tag: "path", attrs: { d: "M8.5 4.5v14.5" } },
    ],
  },
  chartBar: {
    fill: "currentColor",
    stroke: "none",
    elements: [
      { tag: "rect", attrs: { x: 4.5, y: 12, width: 3, height: 7, rx: 1 } },
      { tag: "rect", attrs: { x: 10.5, y: 9, width: 3, height: 10, rx: 1 } },
      { tag: "rect", attrs: { x: 16.5, y: 6, width: 3, height: 13, rx: 1 } },
    ],
  },
  signOut: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M9 20H5.8A1.8 1.8 0 0 1 4 18.2V5.8A1.8 1.8 0 0 1 5.8 4H9" } },
      { tag: "path", attrs: { d: "M14 16l4-4-4-4" } },
      { tag: "path", attrs: { d: "M9.5 12H18" } },
    ],
  },
  arrowLeft: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M19 12H6" } },
      { tag: "path", attrs: { d: "M11 17l-5-5 5-5" } },
    ],
  },
  crown: {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinejoin: "round",
    elements: [
      { tag: "path", attrs: { d: "M4 18h16l-1.2-8.5-4.4 3.2L12 7.6 9.6 12.7 5.2 9.5z" } },
      { tag: "path", attrs: { d: "M4.8 20h14.4", strokeLinecap: "round" } },
    ],
  },
  check: {
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [{ tag: "path", attrs: { d: "M5.5 12.5l4.2 4.2L18.5 8" } }],
  },
  plus: {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    fill: "none",
    elements: [{ tag: "path", attrs: { d: "M12 5v14M5 12h14" } }],
  },
  spinner: {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M12 4a8 8 0 1 1-5.7 2.3", opacity: 0.35 } },
      { tag: "path", attrs: { d: "M12 4a8 8 0 0 1 5.7 2.3" } },
    ],
  },
  inbox: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      {
        tag: "path",
        attrs: { d: "M4.5 6.5h15l.8 9.8a1.8 1.8 0 0 1-1.8 2H5.5a1.8 1.8 0 0 1-1.8-2z" },
      },
      { tag: "path", attrs: { d: "M7.5 12.8h3l1.5 2h0l1.5-2h3" } },
    ],
  },
  warning: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M12 4.5 20 19H4z" } },
      { tag: "path", attrs: { d: "M12 9.2v4.7" } },
      { tag: "circle", attrs: { cx: 12, cy: 16.3, r: 0.9, fill: "currentColor", stroke: "none" } },
    ],
  },
  info: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8 } },
      { tag: "path", attrs: { d: "M12 11.2v5" } },
      { tag: "circle", attrs: { cx: 12, cy: 8, r: 0.9, fill: "currentColor", stroke: "none" } },
    ],
  },
  lock: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "rect", attrs: { x: 5.5, y: 10.5, width: 13, height: 9, rx: 2 } },
      { tag: "path", attrs: { d: "M8.5 10.5V8a3.5 3.5 0 1 1 7 0v2.5" } },
    ],
  },
  sparkles: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      {
        tag: "path",
        attrs: { d: "M12 3.5 13.8 8 18.5 9.8 13.8 11.6 12 16.2 10.2 11.6 5.5 9.8 10.2 8z" },
      },
      { tag: "path", attrs: { d: "M5 4.5v2M4 5.5h2M19 15.5v2M18 16.5h2" } },
    ],
  },
  leaf: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      {
        tag: "path",
        attrs: { d: "M19.5 4.5C9 4.5 5 10.2 5 16.2c0 2 1.6 3.3 3.5 3.3 6 0 11.7-4 11.7-14.5z" },
      },
      { tag: "path", attrs: { d: "M8 16c2-2.4 4.5-4.3 8.4-6.2" } },
    ],
  },
  chevronDown: {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [{ tag: "path", attrs: { d: "m6.5 9 5.5 5.5L17.5 9" } }],
  },
  list: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M9 7.5h10M9 12h10M9 16.5h10M5 7.5h.01M5 12h.01M5 16.5h.01" } },
    ],
  },
  close: {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    fill: "none",
    elements: [{ tag: "path", attrs: { d: "M6.8 6.8 17.2 17.2M17.2 6.8 6.8 17.2" } }],
  },
  download: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M12 4.5v10.2" } },
      { tag: "path", attrs: { d: "m8.5 11.7 3.5 3.5 3.5-3.5" } },
      { tag: "path", attrs: { d: "M5.5 18.5h13" } },
    ],
  },
  image: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "rect", attrs: { x: 4.5, y: 5.5, width: 15, height: 13, rx: 2 } },
      { tag: "circle", attrs: { cx: 9, cy: 10, r: 1.2 } },
      { tag: "path", attrs: { d: "m19.5 15-4.5-4.5-5.5 5.5" } },
    ],
  },
  heartFill: {
    fill: "currentColor",
    stroke: "none",
    elements: [
      {
        tag: "path",
        attrs: {
          d: "M12 20.8c-4.7-3.7-7.5-6.3-7.5-9.7A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 3.3c0 3.4-2.8 6-7.5 9.7z",
        },
      },
    ],
  },
  trash: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M5.5 7.5h13" } },
      {
        tag: "path",
        attrs: { d: "M9.2 7.5V6a1.5 1.5 0 0 1 1.5-1.5h2.6A1.5 1.5 0 0 1 14.8 6v1.5" },
      },
      {
        tag: "path",
        attrs: { d: "M7.2 7.5 8 19a1.7 1.7 0 0 0 1.7 1.5h4.6A1.7 1.7 0 0 0 16 19l.8-11.5" },
      },
      { tag: "path", attrs: { d: "M10 11v6M14 11v6" } },
    ],
  },
  home: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M4.8 11.2 12 5l7.2 6.2" } },
      { tag: "path", attrs: { d: "M6.5 10.2V19h11v-8.8" } },
    ],
  },
  code: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "m9 8.2-3.8 3.8L9 15.8" } },
      { tag: "path", attrs: { d: "m15 8.2 3.8 3.8-3.8 3.8" } },
    ],
  },
  google: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M20 12a8 8 0 1 1-2.3-5.7" } },
      { tag: "path", attrs: { d: "M20 12h-8" } },
      { tag: "path", attrs: { d: "M17.7 6.3 20 8.6" } },
    ],
  },
  columns: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "rect", attrs: { x: 4.5, y: 5, width: 5, height: 14, rx: 1.2 } },
      { tag: "rect", attrs: { x: 14.5, y: 5, width: 5, height: 14, rx: 1.2 } },
    ],
  },
  chevronUp: {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [{ tag: "path", attrs: { d: "m6.5 15 5.5-5.5 5.5 5.5" } }],
  },
  chevronRight: {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [{ tag: "path", attrs: { d: "m9 6.5 5.5 5.5L9 17.5" } }],
  },
  search: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 11, cy: 11, r: 5.8 } },
      { tag: "path", attrs: { d: "m16 16 3.5 3.5" } },
    ],
  },
  arrowUpRight: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M8 16 16 8" } },
      { tag: "path", attrs: { d: "M10 8h6v6" } },
    ],
  },
  slidersHorizontal: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M4.5 7.5h6M14.5 7.5h5" } },
      { tag: "circle", attrs: { cx: 12.5, cy: 7.5, r: 2 } },
      { tag: "path", attrs: { d: "M4.5 16.5h2M10.5 16.5h9" } },
      { tag: "circle", attrs: { cx: 8.5, cy: 16.5, r: 2 } },
    ],
  },
  link: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M9.8 14.2 14.2 9.8" } },
      { tag: "path", attrs: { d: "M8 16a3.5 3.5 0 0 1 0-5l2-2a3.5 3.5 0 0 1 5 5l-.8.8" } },
      { tag: "path", attrs: { d: "M16 8a3.5 3.5 0 0 1 0 5l-2 2a3.5 3.5 0 1 1-5-5l.8-.8" } },
    ],
  },
  settings: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 2.8 } },
      {
        tag: "path",
        attrs: {
          d: "M12 5.2v1.3M12 17.5v1.3M18.8 12h-1.3M6.5 12H5.2M16.8 7.2l-.9.9M8.1 15.9l-.9.9M16.8 16.8l-.9-.9M8.1 8.1l-.9-.9",
        },
      },
    ],
  },
  thermometer: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M12 5.5a2 2 0 0 0-2 2V14a4 4 0 1 0 4 0V7.5a2 2 0 0 0-2-2z" } },
      { tag: "path", attrs: { d: "M12 10.5v5" } },
    ],
  },
  box: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "m12 3.8 7 4v8.4l-7 4-7-4V7.8z" } },
      { tag: "path", attrs: { d: "M12 12.2 5 8.2M12 12.2l7-4M12 12.2v8" } },
    ],
  },
  ban: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8 } },
      { tag: "path", attrs: { d: "m7 17 10-10" } },
    ],
  },
  wave: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M3 12c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0" } },
      {
        tag: "path",
        attrs: { d: "M3 17c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0", opacity: 0.4 },
      },
    ],
  },
  eye: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M2 12S5.5 6 12 6s10 6 10 6-3.5 6-10 6S2 12 2 12z" } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 2.5 } },
    ],
  },
  shield: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      {
        tag: "path",
        attrs: { d: "M12 3L4.5 6.5v5c0 4.4 3.3 8.5 7.5 9.5 4.2-1 7.5-5.1 7.5-9.5v-5L12 3z" },
      },
      { tag: "path", attrs: { d: "m9.5 12 1.8 1.8 3.2-3.3" } },
    ],
  },
  calm: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8.5 } },
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 4 } },
      {
        tag: "path",
        attrs: { d: "M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5", strokeWidth: 1.4, opacity: 0.6 },
      },
    ],
  },
  wind: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M4 8.5h10.5a3 3 0 1 0-3-3" } },
      { tag: "path", attrs: { d: "M4 12h13.5a3 3 0 1 1-3 3" } },
      { tag: "path", attrs: { d: "M4 15.5h7" } },
    ],
  },
  lotus: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
    elements: [
      { tag: "path", attrs: { d: "M12 20c0-4.4-2.5-8-6-9.5 1 4 3 7 6 9.5z" } },
      { tag: "path", attrs: { d: "M12 20c0-4.4 2.5-8 6-9.5-1 4-3 7-6 9.5z" } },
      {
        tag: "path",
        attrs: {
          d: "M12 20V9c0-2.5-1.5-4.5-3.5-5.5C9.5 7 10.5 9 12 9c1.5 0 2.5-2 3.5-5.5C13.5 4.5 12 6.5 12 9",
        },
      },
    ],
  },
  fallback: {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    fill: "none",
    elements: [
      { tag: "circle", attrs: { cx: 12, cy: 12, r: 8 } },
      { tag: "path", attrs: { d: "M8.5 12h7" } },
    ],
  },
};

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
