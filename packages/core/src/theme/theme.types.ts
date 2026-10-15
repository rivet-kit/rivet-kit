export type ColorShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

/**
 * Canonical semantic color severity across all Rivet Kit components.
 */
export type ComponentSeverity =
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warn"
  | "danger"
  | "contrast";

/**
 * Standard sizing scale for Rivet Kit components.
 */
export type ComponentSize = "xs" | "sm" | "md" | "lg" | "xl";

export type ColorScale = Record<ColorShade, string>;

export interface ThemeColors {
  primary: ColorScale;
  surface: {
    light: string;
    dark: string;
    muted: string;
    elevated: string;
  };
  text: {
    light: string;
    dark: string;
  };
}

export interface ThemePreset {
  name: string;
  colors: ThemeColors;
}

export interface BreakpointThresholds {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  "2xl": number;
}

export const APP_BREAKPOINTS: BreakpointThresholds = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};
