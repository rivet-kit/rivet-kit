/**
 * Navigation anchor or route link within an AppNavbar.
 */
export interface AppNavbarLink {
  /**
   * Visible label text for the link.
   */
  label: string;
  /**
   * Client-side router target path.
   */
  to?: string;
  /**
   * External URL destination for standard anchor navigation.
   */
  href?: string;
  /**
   * Whether the link represents the current active page.
   * @default false
   */
  active?: boolean;
}

/**
 * Locale choice item for the navbar language selector dropdown.
 */
export interface AppNavbarLocaleOption {
  /**
   * Human-readable language name (e.g. 'English', 'Français').
   */
  label: string;
  /**
   * BCP 47 language code or locale identifier (e.g. 'en', 'fr').
   */
  value: string;
  [key: string]: unknown;
}

/**
 * Contract specification for responsive application top navigation bars across all framework adapters.
 */
export interface BaseAppNavbarProps {
  /**
   * Target destination route for clicking the brand logo or title.
   */
  homeTo: string;
  /**
   * Array of primary navigation links displayed across the navbar.
   */
  links?: AppNavbarLink[];
  /**
   * Currently active locale code.
   */
  locale: string;
  /**
   * Available locale choices rendered in the language switcher.
   */
  localeOptions: AppNavbarLocaleOption[];
  /**
   * Accessible ARIA label for the locale switcher dropdown.
   */
  localeAriaLabel: string;
  /**
   * Icon glyph name displayed for the theme toggle button.
   */
  themeIcon: string;
  /**
   * Accessible text label for the theme toggle button.
   */
  themeLabel: string;
  /**
   * Brand text title displayed next to the logo.
   */
  brandName?: string;
  /**
   * Image URL for the brand logo.
   */
  logoSrc?: string;
  /**
   * Accessible label for opening the mobile hamburger drawer menu.
   */
  menuOpenLabel: string;
  /**
   * Accessible label for closing the mobile hamburger drawer menu.
   */
  menuCloseLabel: string;
  /**
   * Whether to force compact mobile drawer layout regardless of viewport width.
   * @default false
   */
  compactMobile?: boolean;
}
