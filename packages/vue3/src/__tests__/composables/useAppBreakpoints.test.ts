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
    [375, true, false],
    [767, true, false],
    [768, false, false],
    [1023, false, false],
    [1024, false, true],
    [1440, false, true],
  ])("at %ipx: isMobile=%s isDesktop=%s", (width, mobile, desktop) => {
    atWidth(width);
    const { isMobile, isDesktop } = useAppBreakpoints();
    expect(isMobile.value).toBe(mobile);
    expect(isDesktop.value).toBe(desktop);
  });
});
