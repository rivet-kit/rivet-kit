import type { IconName } from "./icon.types";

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

export const BASE_GLYPHS: Partial<Record<IconName, GlyphData>> = {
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
};
