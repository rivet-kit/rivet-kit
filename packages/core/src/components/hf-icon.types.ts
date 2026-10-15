import type { IconName, IconToken } from "../icons/icon.types";

/**
 * Contract specification for SVG vector Icon primitives across all framework adapters.
 */
export interface BaseHfIconProps {
  /**
   * Name of an icon glyph in the registered catalog (e.g. 'check', 'close', 'search').
   */
  name?: IconName | string;
  /**
   * Design token identifier mapping to an icon definition.
   */
  token?: IconToken;
  /**
   * Raw SVG path string `d` attribute.
   */
  path?: string;
  /**
   * Array of SVG path strings for multi-path icon glyphs.
   */
  paths?: string[];
  /**
   * SVG viewBox attribute defining the internal coordinate space.
   * @default '0 0 24 24'
   */
  viewBox?: string;
  /**
   * Pixel dimensions or CSS size of the icon (width and height).
   * @default '1rem'
   */
  size?: string | number;
  /**
   * SVG stroke color value.
   */
  stroke?: string;
  /**
   * SVG stroke width thickness.
   */
  strokeWidth?: number | string;
  /**
   * Whether the icon is purely decorative, applying aria-hidden='true'.
   * @default true
   */
  decorative?: boolean;
  /**
   * Accessible text label applied when decorative is false.
   */
  ariaLabel?: string;
  /**
   * CSS class name applied to the SVG element.
   */
  className?: string;
  /**
   * Alias for className (Vue).
   */
  class?: string;
}
