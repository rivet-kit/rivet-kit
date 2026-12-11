import type { CatalogComponent } from "./types";

/**
 * Feedback, notification, and media/icon primitives.
 */
export const feedbackAndMediaComponents: CatalogComponent[] = [
  {
    name: "Toast",
    category: "Feedback",
    description:
      "Floating toast notification container with auto-dismiss, hover pause, and toast manager.",
    useCase: "Action success confirmations, network error alerts, copy-to-clipboard notices",
    docsSlug: "toast",
    react: "Ready",
    vue: "Ready",
    astro: "Island",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "Message",
    category: "Feedback",
    description: "Prominent banner alert message for critical warnings, errors, or tips.",
    useCase: "Maintenance notices, permission alerts, validation summary banners",
    docsSlug: "message",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "InlineMessage",
    category: "Feedback",
    description: "Compact inline indicator for field-level errors or contextual help.",
    useCase: "Form field validation errors, input helper tips, inline security notes",
    docsSlug: "inline-message",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
  {
    name: "HfIcon",
    category: "Media & Icons",
    description:
      "Zero-runtime overhead SVG icon renderer with built-in glyphs and Pictogrammers registry.",
    useCase: "Action button icons, status indicators, external Pictogrammers SVG paths",
    docsSlug: "hf-icon",
    react: "Ready",
    vue: "Ready",
    astro: "Ready",
    svelte: "Ready",
    solid: "Ready",
  },
];
