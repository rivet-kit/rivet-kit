import type { IconDefinition, IconName, IconSource, IconToken } from "./icon.types";

export const tokenToName: Record<IconToken, IconName> = {
  "nav.theme.light": "sun",
  "nav.theme.dark": "moon",
  "nav.theme.system": "palette",
  "nav.menu": "menu",
  "user.profile": "user",
  "user.favorites": "heart",
  "user.logbook": "book",
  "user.stats": "chartBar",
  "user.logout": "signOut",
};

const customIconRegistry = new Map<string, IconDefinition>();

/**
 * Register a single icon from external libraries such as Pictogrammers (@mdi/js),
 * FontAwesome, Lucide, or custom SVG paths.
 *
 * @example
 * // Direct SVG path from Pictogrammers / @mdi/js
 * registerIcon("account", mdiAccount);
 *
 * @example
 * // IconDefinition with custom viewBox
 * registerIcon("pictogram:box", { path: "M...", viewBox: "0 0 32 32" });
 */
export function registerIcon(name: string, source: IconSource): void {
  if (typeof source === "string") {
    customIconRegistry.set(name, { path: source, viewBox: "0 0 24 24" });
  } else {
    customIconRegistry.set(name, { viewBox: "0 0 24 24", ...source });
  }
}

/**
 * Register multiple icons from external libraries in bulk.
 *
 * @example
 * registerIcons({
 *   account: mdiAccount,
 *   cart: mdiCart,
 *   rocket: mdiRocketLaunch,
 * });
 */
export function registerIcons(icons: Record<string, IconSource>): void {
  for (const [name, source] of Object.entries(icons)) {
    registerIcon(name, source);
  }
}

/**
 * Unregister a previously registered custom icon.
 */
export function unregisterIcon(name: string): void {
  customIconRegistry.delete(name);
}

/**
 * Remove all custom registered icons.
 */
export function clearCustomIcons(): void {
  customIconRegistry.clear();
}

/**
 * Retrieve a registered custom icon definition if present.
 */
export function getRegisteredIcon(name: string): IconDefinition | undefined {
  return customIconRegistry.get(name);
}

/**
 * Check whether a string looks like an SVG path string (e.g. from Pictogrammers/MDI).
 * SVG path strings typically begin with Move-to (M or m).
 */
export function isSvgPath(value?: string): boolean {
  if (!value || typeof value !== "string") return false;
  const trimmed = value.trim();
  return /^[Mm]\s*[-0-9.e]/.test(trimmed);
}
