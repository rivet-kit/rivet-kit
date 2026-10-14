import { describe, it, expect, beforeEach } from "vitest";
import {
  registerIcon,
  registerIcons,
  unregisterIcon,
  clearCustomIcons,
  getRegisteredIcon,
  isSvgPath,
  tokenToName,
} from "./iconRegistry";

describe("core icon registry and external library support", () => {
  beforeEach(() => {
    clearCustomIcons();
  });

  it("detects SVG path strings like Pictogrammers / @mdi/js", () => {
    // Pictogrammers mdiAccount path
    const mdiAccount =
      "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";
    expect(isSvgPath(mdiAccount)).toBe(true);
    expect(isSvgPath("m 10 10 h 20 v 20 z")).toBe(true);
    expect(isSvgPath("sun")).toBe(false);
    expect(isSvgPath("nav.theme.dark")).toBe(false);
    expect(isSvgPath("")).toBe(false);
    expect(isSvgPath(undefined)).toBe(false);
  });

  it("registers a single external icon via path string", () => {
    const mdiCart = "M17,18A2,2 0 0,1 19,20A2,2 0 0,1 17,22A2,2 0 0,1 15,20A2,2 0 0,1 17,18Z";
    registerIcon("mdi:cart", mdiCart);

    const icon = getRegisteredIcon("mdi:cart");
    expect(icon).toBeDefined();
    expect(icon?.path).toBe(mdiCart);
    expect(icon?.viewBox).toBe("0 0 24 24");
  });

  it("registers an icon definition with custom viewBox and options", () => {
    registerIcon("custom:badge", {
      path: "M10 10 H20 V20 H10 Z",
      viewBox: "0 0 32 32",
      fillRule: "evenodd",
    });

    const icon = getRegisteredIcon("custom:badge");
    expect(icon?.path).toBe("M10 10 H20 V20 H10 Z");
    expect(icon?.viewBox).toBe("0 0 32 32");
    expect(icon?.fillRule).toBe("evenodd");
  });

  it("registers multiple external icons in bulk", () => {
    registerIcons({
      "mdi:account": "M12,4A4,4...",
      "mdi:rocket": "M2.81,14.12...",
      "fa:star": { path: "M12,2...", viewBox: "0 0 512 512" },
    });

    expect(getRegisteredIcon("mdi:account")?.path).toBe("M12,4A4,4...");
    expect(getRegisteredIcon("mdi:rocket")?.path).toBe("M2.81,14.12...");
    expect(getRegisteredIcon("fa:star")?.viewBox).toBe("0 0 512 512");
  });

  it("unregisters icons and clears custom registry", () => {
    registerIcon("temp", "M1 1");
    expect(getRegisteredIcon("temp")).toBeDefined();

    unregisterIcon("temp");
    expect(getRegisteredIcon("temp")).toBeUndefined();

    registerIcon("one", "M1 1");
    registerIcon("two", "M2 2");
    clearCustomIcons();
    expect(getRegisteredIcon("one")).toBeUndefined();
    expect(getRegisteredIcon("two")).toBeUndefined();
  });

  it("preserves standard token to name mappings", () => {
    expect(tokenToName["nav.theme.light"]).toBe("sun");
    expect(tokenToName["user.profile"]).toBe("user");
  });
});
