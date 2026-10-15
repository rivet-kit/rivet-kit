/**
 * useAppBreakpoints — single source of truth for viewport breakpoint
 * detection across apps.
 *
 * Backed by @vueuse/core's `useBreakpoints`, which is SSR-safe (returns a
 * sensible default before hydration, then reacts to real matchMedia
 * changes) rather than reading `window` directly at call time.
 */
import { useBreakpoints } from "@vueuse/core";
import { computed, type ComputedRef } from "vue";

export const APP_BREAKPOINTS = {
  /** Below this: collapsed/stacked mobile layouts (World HUD, MixWidget). */
  mobile: 768,
  /** At or above this: full desktop layout (2D/3D Matrix toggle). */
  desktop: 1024,
} as const;

export type BreakpointKey = keyof typeof APP_BREAKPOINTS;

export interface AppBreakpoints {
  /** True when the viewport is narrower than APP_BREAKPOINTS.mobile (768px). */
  isMobile: ComputedRef<boolean>;
  /** True when viewport is between 768px and 1023px. */
  isTablet: ComputedRef<boolean>;
  /** True when the viewport is at least APP_BREAKPOINTS.desktop (1024px) wide. */
  isDesktop: ComputedRef<boolean>;
  /** Active breakpoint name: "mobile" | "tablet" | "desktop". */
  activeBreakpoint: ComputedRef<"mobile" | "tablet" | "desktop">;
  /** Check if viewport width is at least bp. */
  greaterOrEqual: (bp: number | BreakpointKey) => boolean;
  /** Check if viewport width is at most bp. */
  smallerOrEqual: (bp: number | BreakpointKey) => boolean;
}

export function useAppBreakpoints(): AppBreakpoints {
  const breakpoints = useBreakpoints(APP_BREAKPOINTS);

  const isMobile = computed(() => breakpoints.smaller("mobile").value);
  const isDesktop = computed(() => breakpoints.greaterOrEqual("desktop").value);
  const isTablet = computed(() => !isMobile.value && !isDesktop.value);

  const activeBreakpoint = computed<"mobile" | "tablet" | "desktop">(() => {
    if (isMobile.value) return "mobile";
    if (isDesktop.value) return "desktop";
    return "tablet";
  });

  const greaterOrEqual = (bp: number | BreakpointKey) => {
    if (typeof bp === "string") {
      return breakpoints.greaterOrEqual(bp).value;
    }
    const width = typeof window !== "undefined" ? window.innerWidth : 1024;
    return width >= bp;
  };

  const smallerOrEqual = (bp: number | BreakpointKey) => {
    if (typeof bp === "string") {
      return breakpoints.smallerOrEqual(bp).value;
    }
    const width = typeof window !== "undefined" ? window.innerWidth : 1024;
    return width <= bp;
  };

  return {
    isMobile,
    isTablet,
    isDesktop,
    activeBreakpoint,
    greaterOrEqual,
    smallerOrEqual,
  };
}
