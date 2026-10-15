import type { IconName } from "./icon.types";
import type { GlyphData } from "./glyphs.base";

export const EXTENDED_GLYPHS: Partial<Record<IconName, GlyphData>> = {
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
