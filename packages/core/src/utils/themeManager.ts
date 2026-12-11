/**
 * Supported Rivet Kit visual theme modes.
 */
export type ThemeMode = "light" | "dark";

/**
 * Applies a theme mode to a root element (`document.documentElement` by default)
 * using both `data-theme` and the `.dark` class for full CSS token interoperability.
 */
export function applyTheme(mode: ThemeMode, root?: HTMLElement | null): ThemeMode {
  const target = root ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (target) {
    target.setAttribute("data-theme", mode);
    if (mode === "dark") {
      target.classList.add("dark");
    } else {
      target.classList.remove("dark");
    }
  }
  return mode;
}

/**
 * Reads the currently active theme mode from a root element.
 */
export function getTheme(root?: HTMLElement | null): ThemeMode {
  const target = root ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (!target) return "light";
  const attr = target.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  return target.classList.contains("dark") ? "dark" : "light";
}

/**
 * Toggles between light and dark theme modes and returns the newly active mode.
 */
export function toggleTheme(root?: HTMLElement | null): ThemeMode {
  const next: ThemeMode = getTheme(root) === "dark" ? "light" : "dark";
  return applyTheme(next, root);
}

/**
 * Initializes the theme mode from an explicit preference or system `prefers-color-scheme`.
 */
export function initTheme(preferred?: ThemeMode | "system", root?: HTMLElement | null): ThemeMode {
  if (preferred === "light" || preferred === "dark") {
    return applyTheme(preferred, root);
  }
  const prefersDark =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return applyTheme(prefersDark ? "dark" : "light", root);
}
