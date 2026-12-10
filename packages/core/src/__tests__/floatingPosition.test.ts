import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { applyFloatingPosition, computeFloatingPosition } from "../utils/floatingPosition";

describe("floatingPosition", () => {
  const viewport = { width: 1024, height: 768 };

  it("places floating element below anchor aligned to start when space suffices", () => {
    const pos = computeFloatingPosition(
      { top: 100, left: 120, bottom: 140, right: 320, width: 200, height: 40 },
      { top: 0, left: 0, bottom: 180, right: 200, width: 200, height: 180 },
      viewport,
    );
    expect(pos).toEqual({ top: 144, left: 120, placement: "bottom" });
  });

  it("flips above anchor when clipped at bottom and above has room", () => {
    const pos = computeFloatingPosition(
      { top: 620, left: 50, bottom: 660, right: 250, width: 200, height: 40 },
      { top: 0, left: 0, bottom: 150, right: 200, width: 200, height: 150 },
      viewport,
      { offset: 6, margin: 8 },
    );
    expect(pos).toEqual({ top: 464, left: 50, placement: "top" });
  });

  it("flips upward when neither side fully fits but spaceAbove exceeds spaceBelow", () => {
    const pos = computeFloatingPosition(
      { top: 450, left: 100, bottom: 490, right: 300, width: 200, height: 40 },
      { top: 0, left: 0, bottom: 500, right: 200, width: 200, height: 500 },
      viewport,
    );
    expect(pos.placement).toBe("top");
    expect(pos.top).toBe(8);
  });

  it("stays below and clamps to bottom when spaceBelow >= spaceAbove and neither side fully fits", () => {
    const pos = computeFloatingPosition(
      { top: 200, left: 100, bottom: 240, right: 300, width: 200, height: 40 },
      { top: 0, left: 0, bottom: 600, right: 200, width: 200, height: 600 },
      viewport,
    );
    expect(pos.placement).toBe("bottom");
    expect(pos.top).toBe(160);
  });

  it("supports end alignment and clamps horizontal overflow", () => {
    const endAligned = computeFloatingPosition(
      { top: 40, left: 820, bottom: 80, right: 980, width: 160, height: 40 },
      { top: 0, left: 0, bottom: 120, right: 260, width: 260, height: 120 },
      viewport,
      { align: "end" },
    );
    expect(endAligned.left).toBe(720);

    const clampedRight = computeFloatingPosition(
      { top: 40, left: 950, bottom: 80, right: 1010, width: 60, height: 40 },
      { top: 0, left: 0, bottom: 120, right: 260, width: 260, height: 120 },
      viewport,
    );
    expect(clampedRight.left).toBe(756);

    const clampedLeft = computeFloatingPosition(
      { top: 40, left: -20, bottom: 80, right: 40, width: 60, height: 40 },
      { top: 0, left: 0, bottom: 120, right: 260, width: 260, height: 120 },
      viewport,
      { align: "end" },
    );
    expect(clampedLeft.left).toBe(8);
  });

  it("handles exact boundary conditions for fitsBelow, fitsAbove, and equal vertical space", () => {
    // Exact fitsBelow boundary: belowTop (600 + 4) + height (156) === 760 === viewport.height (768) - margin (8)
    const exactBelow = computeFloatingPosition(
      { top: 560, left: 50, bottom: 600, right: 250, width: 200, height: 40 },
      { top: 0, left: 0, bottom: 156, right: 200, width: 200, height: 156 },
      viewport,
      { offset: 4, margin: 8 },
    );
    expect(exactBelow.placement).toBe("bottom");
    expect(exactBelow.top).toBe(604);

    // Exact fitsAbove boundary when below overflows by 1px: aboveTop === margin (8)
    const exactAbove = computeFloatingPosition(
      { top: 112, left: 50, bottom: 152, right: 250, width: 200, height: 40 },
      { top: 0, left: 0, bottom: 100, right: 200, width: 200, height: 100 },
      { width: 1024, height: 260 },
      { offset: 4, margin: 8 },
    );
    expect(exactAbove.placement).toBe("top");
    expect(exactAbove.top).toBe(8);

    // Equal space above and below (both 100px), neither fits a 150px panel -> stays bottom
    const equalSpace = computeFloatingPosition(
      { top: 108, left: 50, bottom: 148, right: 250, width: 200, height: 40 },
      { top: 0, left: 0, bottom: 150, right: 200, width: 200, height: 150 },
      { width: 1024, height: 256 },
      { offset: 4, margin: 8 },
    );
    expect(equalSpace.placement).toBe("bottom");
  });

  it("matches anchor width when matchWidth is enabled", () => {
    const pos = computeFloatingPosition(
      { top: 40, left: 20, bottom: 72, right: 260, width: 240, height: 32 },
      { top: 0, left: 0, bottom: 100, right: 120, width: 120, height: 100 },
      viewport,
      { matchWidth: true },
    );
    expect(pos.minWidth).toBe(240);
  });

  describe("applyFloatingPosition", () => {
    const originalWindow = globalThis.window;

    beforeEach(() => {
      Object.defineProperty(globalThis, "window", {
        value: { innerWidth: 800, innerHeight: 600 },
        configurable: true,
        writable: true,
      });
    });

    afterEach(() => {
      Object.defineProperty(globalThis, "window", {
        value: originalWindow,
        configurable: true,
        writable: true,
      });
    });

    it("applies fixed position styles onto floating element", () => {
      const anchor = {
        getBoundingClientRect: vi.fn(() => ({
          top: 50,
          left: 100,
          bottom: 82,
          right: 300,
          width: 200,
          height: 32,
        })),
      } as unknown as HTMLElement;

      const floating = {
        style: {} as Record<string, string>,
        getBoundingClientRect: vi.fn(() => ({
          top: 0,
          left: 0,
          bottom: 140,
          right: 160,
          width: 160,
          height: 140,
        })),
      } as unknown as HTMLElement;

      const result = applyFloatingPosition(anchor, floating, { matchWidth: true });
      expect(result.top).toBe(86);
      expect(result.left).toBe(100);
      expect(result.minWidth).toBe(200);
      expect(floating.style.position).toBe("fixed");
      expect(floating.style.top).toBe("86px");
      expect(floating.style.left).toBe("100px");
      expect(floating.style.minWidth).toBe("200px");
    });

    it("works without matchWidth", () => {
      const anchor = {
        getBoundingClientRect: () => ({
          top: 10,
          left: 20,
          bottom: 40,
          right: 120,
          width: 100,
          height: 30,
        }),
      } as unknown as HTMLElement;

      const floating = {
        style: {} as Record<string, string>,
        getBoundingClientRect: () => ({
          top: 0,
          left: 0,
          bottom: 80,
          right: 150,
          width: 150,
          height: 80,
        }),
      } as unknown as HTMLElement;

      const result = applyFloatingPosition(anchor, floating);
      expect(result.minWidth).toBeUndefined();
      expect(floating.style.minWidth).toBeUndefined();
    });
  });
});
