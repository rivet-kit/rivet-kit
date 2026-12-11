import type { ThemePreset } from "./theme.types";

/**
 * Default Rivet Kit color palette preset covering primary emerald scale,
 * light/dark surface tokens, and accessible foreground text colors.
 */
export const rivetPreset: ThemePreset = {
  name: "rivet",
  colors: {
    primary: {
      50: "#edfbf1",
      100: "#d4f5de",
      200: "#a8e5b8",
      300: "#76cf91",
      400: "#52b46e",
      500: "#3a9153",
      600: "#2a6b3c",
      700: "#1e4d2b",
      800: "#163a21",
      900: "#0f2916",
      950: "#061209",
    },
    surface: {
      light: "#ffffff",
      dark: "#0c1a10",
      muted: "#f8fbf8",
      elevated: "#112016",
    },
    text: {
      light: "#173124",
      dark: "#ecfff1",
    },
  },
};

export default rivetPreset;
