import { describe, it, expect, vi, afterEach } from "vitest";
import { APP_BREAKPOINTS, useAppBreakpoints } from "../../composables/useAppBreakpoints";

// Evaluate each media query against a fixed viewport width, the same way a
// browser's matchMedia would for the min-width/max-width queries vueuse emits.
const atWidth = (width: number) =>
  vi.stubGlobal("matchMedia", (query: string) => {
    const min = /min-width:\s*([\d.]+)px/.exec(query);
    const max = /max-width:\s*([\d.]+)px/.exec(query);
    const matches = (!min || width >= Number(min[1])) && (!max || width <= Number(max[1]));
    return { matches, media: query, addEventListener: () => {}, removeEventListener: () => {} };
  });

describe("useAppBreakpoints", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("keeps the thresholds every call site was migrated from (#131)", () => {
    expect(APP_BREAKPOINTS).toEqual({ mobile: 768, desktop: 1024 });
  });

  it.each([
    [375, true, false, false, "mobile"],
    [767, true, false, false, "mobile"],
    [768, false, true, false, "tablet"],
    [1023, false, true, false, "tablet"],
    [1024, false, false, true, "desktop"],
    [1440, false, false, true, "desktop"],
  ] as const)(
    "at %ipx: isMobile=%s isTablet=%s isDesktop=%s active=%s",
    (width, mobile, tablet, desktop, active) => {
      atWidth(width);
      const { isMobile, isTablet, isDesktop, activeBreakpoint } = useAppBreakpoints();
      expect(isMobile.value).toBe(mobile);
      expect(isTablet.value).toBe(tablet);
      expect(isDesktop.value).toBe(desktop);
      expect(activeBreakpoint.value).toBe(active);
    },
  );

  it("evaluates greaterOrEqual and smallerOrEqual with keys and numeric widths", () => {
    atWidth(800);
    const { greaterOrEqual, smallerOrEqual } = useAppBreakpoints();
    expect(greaterOrEqual("mobile")).toBe(true);
    expect(smallerOrEqual("desktop")).toBe(true);
    expect(greaterOrEqual(700)).toBe(true);
    expect(smallerOrEqual(700)).toBe(false);
  });
});
