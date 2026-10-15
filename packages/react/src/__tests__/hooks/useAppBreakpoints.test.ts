import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAppBreakpoints, APP_BREAKPOINTS } from "../../composables/useAppBreakpoints";

describe("useAppBreakpoints (React)", () => {
  let originalInnerWidth: number;

  beforeEach(() => {
    originalInnerWidth = window.innerWidth;
  });

  afterEach(() => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    });
    vi.restoreAllMocks();
  });

  const setWidth = (width: number) => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: width,
    });
  };

  it("exports standard breakpoint constants", () => {
    expect(APP_BREAKPOINTS).toEqual({ mobile: 768, desktop: 1024 });
  });

  it("detects mobile viewport (< 768px)", () => {
    setWidth(500);
    const { result } = renderHook(() => useAppBreakpoints());

    expect(result.current.isMobile).toBe(true);
    expect(result.current.isTablet).toBe(false);
    expect(result.current.isDesktop).toBe(false);
    expect(result.current.activeBreakpoint).toBe("mobile");
    expect(result.current.greaterOrEqual("mobile")).toBe(false);
    expect(result.current.smallerOrEqual("mobile")).toBe(true);
    expect(result.current.greaterOrEqual(400)).toBe(true);
    expect(result.current.smallerOrEqual(400)).toBe(false);
  });

  it("detects tablet viewport (768px - 1023px)", () => {
    setWidth(800);
    const { result } = renderHook(() => useAppBreakpoints());

    expect(result.current.isMobile).toBe(false);
    expect(result.current.isTablet).toBe(true);
    expect(result.current.isDesktop).toBe(false);
    expect(result.current.activeBreakpoint).toBe("tablet");
    expect(result.current.greaterOrEqual("mobile")).toBe(true);
    expect(result.current.smallerOrEqual("desktop")).toBe(true);
  });

  it("detects desktop viewport (>= 1024px)", () => {
    setWidth(1200);
    const { result } = renderHook(() => useAppBreakpoints());

    expect(result.current.isMobile).toBe(false);
    expect(result.current.isTablet).toBe(false);
    expect(result.current.isDesktop).toBe(true);
    expect(result.current.activeBreakpoint).toBe("desktop");
    expect(result.current.greaterOrEqual("desktop")).toBe(true);
    expect(result.current.smallerOrEqual("desktop")).toBe(false);
  });

  it("updates state dynamically on window resize", () => {
    setWidth(1200);
    const { result } = renderHook(() => useAppBreakpoints());
    expect(result.current.isDesktop).toBe(true);

    act(() => {
      setWidth(400);
      window.dispatchEvent(new Event("resize"));
    });

    expect(result.current.isMobile).toBe(true);
    expect(result.current.isDesktop).toBe(false);
    expect(result.current.activeBreakpoint).toBe("mobile");
  });

  it("removes event listener on unmount", () => {
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const { unmount } = renderHook(() => useAppBreakpoints());

    unmount();
    expect(removeSpy).toHaveBeenCalledWith("resize", expect.any(Function));
  });
});
