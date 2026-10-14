export interface AppNavbarLink {
  label: string;
  to?: string;
  href?: string;
  active?: boolean;
}

export interface AppNavbarLocaleOption {
  label: string;
  value: string;
  [key: string]: unknown;
}

export interface BaseAppNavbarProps {
  homeTo: string;
  links?: AppNavbarLink[];
  locale: string;
  localeOptions: AppNavbarLocaleOption[];
  localeAriaLabel: string;
  themeIcon: string;
  themeLabel: string;
  brandName?: string;
  logoSrc?: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  compactMobile?: boolean;
}
