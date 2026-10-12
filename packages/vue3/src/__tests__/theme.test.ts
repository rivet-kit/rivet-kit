import { describe, it, expect } from "vitest";
import rivetPresetDefault, { rivetPreset } from "../theme/rivetPreset";

describe("rivetPreset", () => {
  it("exposes the same preset as named and default export", () => {
    expect(rivetPresetDefault).toBe(rivetPreset);
  });

  it("defines a full 50–950 primary scale of hex colours", () => {
    const scale = rivetPreset.colors.primary;
    expect(Object.keys(scale).map(Number)).toEqual([
      50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
    ]);
    for (const hex of Object.values(scale)) expect(hex).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("defines light and dark surface and text colours", () => {
    expect(rivetPreset.colors.surface).toEqual(
      expect.objectContaining({ light: expect.any(String), dark: expect.any(String) }),
    );
    expect(rivetPreset.colors.text).toEqual({
      light: expect.any(String),
      dark: expect.any(String),
    });
  });
});
