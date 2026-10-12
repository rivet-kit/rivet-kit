import { describe, it, expect } from "vitest";
import herbFullPresetDefault, { herbFullPreset } from "../theme/herbFullPreset";

describe("herbFullPreset", () => {
  it("exposes the same preset as named and default export", () => {
    expect(herbFullPresetDefault).toBe(herbFullPreset);
  });

  it("defines a full 50–950 primary scale of hex colours", () => {
    const scale = herbFullPreset.colors.primary;
    expect(Object.keys(scale).map(Number)).toEqual([
      50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
    ]);
    for (const hex of Object.values(scale)) expect(hex).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("defines light and dark surface and text colours", () => {
    expect(herbFullPreset.colors.surface).toEqual(
      expect.objectContaining({ light: expect.any(String), dark: expect.any(String) }),
    );
    expect(herbFullPreset.colors.text).toEqual({
      light: expect.any(String),
      dark: expect.any(String),
    });
  });
});
