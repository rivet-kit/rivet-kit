/**
 * useAppBreakpoints — single source of truth for viewport breakpoint
 * detection across Herbful apps.
 *
 * Before this existed, matrix-app had four independent, uncoordinated
 * mechanisms doing the same kind of check with different values and
 * different reactivity guarantees: a raw `window.innerWidth < 768` read
 * inside a function (useHerbWorld.ts), a plain constant compared the same
 * way (worldLayoutMetrics.ts), and two separate `window.matchMedia(...)`
 * listeners with different thresholds (AppLayout.vue at 768px,
 * HerbMatrixView.vue at 1024px) — see GitHub issue #131.
 *
 * Backed by @vueuse/core's `useBreakpoints`, which is SSR-safe (returns a
 * sensible default before hydration, then reacts to real matchMedia
 * changes) rather than reading `window` directly at call time.
 *
 * The two thresholds match what was already in use at every call site this
 * replaces — unifying the *mechanism*, not silently changing behavior.
 */
import { useBreakpoints } from "@vueuse/core";
import { computed, type ComputedRef } from "vue";

export const APP_BREAKPOINTS = {
  /** Below this: collapsed/stacked mobile layouts (World HUD, MixWidget). */
  mobile: 768,
  /** At or above this: full desktop layout (2D/3D Matrix toggle). */
  desktop: 1024,
} as const;

export interface AppBreakpoints {
  /** True when the viewport is narrower than APP_BREAKPOINTS.mobile (768px). */
  isMobile: ComputedRef<boolean>;
  /** True when the viewport is at least APP_BREAKPOINTS.desktop (1024px) wide. */
  isDesktop: ComputedRef<boolean>;
}

export function useAppBreakpoints(): AppBreakpoints {
  const breakpoints = useBreakpoints(APP_BREAKPOINTS);

  return {
    isMobile: computed(() => breakpoints.smaller("mobile").value),
    isDesktop: computed(() => breakpoints.greaterOrEqual("desktop").value),
  };
}
