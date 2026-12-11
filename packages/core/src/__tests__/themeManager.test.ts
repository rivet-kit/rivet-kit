import { afterEach, describe, expect, it, vi } from "vitest";
import { applyTheme, getTheme, initTheme, toggleTheme } from "../utils/themeManager";

function createFakeRoot() {
  const attrs = new Map<string, string>();
  const classes = new Set<string>();
  return {
    setAttribute: (k: string, v: string) => attrs.set(k, v),
    getAttribute: (k: string) => attrs.get(k) ?? null,
    classList: {
      add: (c: string) => classes.add(c),
      remove: (c: string) => classes.delete(c),
      contains: (c: string) => classes.has(c),
    },
  } as unknown as HTMLElement;
}

describe("themeManager", () => {
  const originalDocument = globalThis.document;
  const originalWindow = globalThis.window;

  afterEach(() => {
    Object.defineProperty(globalThis, "document", {
      value: originalDocument,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, "window", {
      value: originalWindow,
      configurable: true,
      writable: true,
    });
  });

  it("applies, reads, and toggles light and dark modes on a root element", () => {
    const root = createFakeRoot();
    expect(getTheme(root)).toBe("light");

    expect(applyTheme("dark", root)).toBe("dark");
    expect(root.getAttribute("data-theme")).toBe("dark");
    expect(root.classList.contains("dark")).toBe(true);
    expect(getTheme(root)).toBe("dark");

    expect(toggleTheme(root)).toBe("light");
    expect(root.getAttribute("data-theme")).toBe("light");
    expect(root.classList.contains("dark")).toBe(false);
    expect(getTheme(root)).toBe("light");

    expect(toggleTheme(root)).toBe("dark");
    expect(getTheme(root)).toBe("dark");
  });

  it("falls back to .dark class when data-theme is absent and handles SSR safely", () => {
    const root = createFakeRoot();
    root.classList.add("dark");
    expect(getTheme(root)).toBe("dark");

    Object.defineProperty(globalThis, "document", {
      value: undefined,
      configurable: true,
      writable: true,
    });
    expect(applyTheme("dark")).toBe("dark");
    expect(getTheme()).toBe("light");
  });

  it("initializes theme from explicit mode or system prefers-color-scheme", () => {
    const root = createFakeRoot();
    expect(initTheme("dark", root)).toBe("dark");
    expect(initTheme("light", root)).toBe("light");

    const matchMediaDark = vi.fn(() => ({ matches: true }));
    Object.defineProperty(globalThis, "window", {
      value: { matchMedia: matchMediaDark },
      configurable: true,
      writable: true,
    });
    expect(initTheme("system", root)).toBe("dark");
    expect(matchMediaDark).toHaveBeenCalledWith("(prefers-color-scheme: dark)");

    const matchMediaLight = vi.fn(() => ({ matches: false }));
    Object.defineProperty(globalThis, "window", {
      value: { matchMedia: matchMediaLight },
      configurable: true,
      writable: true,
    });
    expect(initTheme(undefined, root)).toBe("light");
    expect(matchMediaLight).toHaveBeenCalledWith("(prefers-color-scheme: dark)");

    // Window without matchMedia falls back to light
    Object.defineProperty(globalThis, "window", {
      value: {},
      configurable: true,
      writable: true,
    });
    expect(initTheme("system", root)).toBe("light");

    // Undefined window (SSR) falls back to light
    Object.defineProperty(globalThis, "window", {
      value: undefined,
      configurable: true,
      writable: true,
    });
    expect(initTheme("system", root)).toBe("light");

    // Default document.documentElement resolution when root is omitted
    const fakeDocRoot = createFakeRoot();
    Object.defineProperty(globalThis, "document", {
      value: { documentElement: fakeDocRoot },
      configurable: true,
      writable: true,
    });
    expect(applyTheme("dark")).toBe("dark");
    expect(getTheme()).toBe("dark");
    expect(toggleTheme()).toBe("light");
    expect(getTheme()).toBe("light");
  });
});
