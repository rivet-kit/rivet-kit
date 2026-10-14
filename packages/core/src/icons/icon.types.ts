export type IconToken =
  | "nav.theme.light"
  | "nav.theme.dark"
  | "nav.theme.system"
  | "nav.menu"
  | "user.profile"
  | "user.favorites"
  | "user.logbook"
  | "user.stats"
  | "user.logout";

export type IconName =
  | "sun"
  | "moon"
  | "palette"
  | "menu"
  | "user"
  | "heart"
  | "book"
  | "chartBar"
  | "signOut"
  | "arrowLeft"
  | "crown"
  | "check"
  | "plus"
  | "spinner"
  | "inbox"
  | "warning"
  | "info"
  | "lock"
  | "sparkles"
  | "leaf"
  | "chevronDown"
  | "list"
  | "close"
  | "download"
  | "image"
  | "heartFill"
  | "trash"
  | "home"
  | "code"
  | "google"
  | "columns"
  | "chevronUp"
  | "chevronRight"
  | "search"
  | "arrowUpRight"
  | "slidersHorizontal"
  | "link"
  | "settings"
  | "thermometer"
  | "box"
  | "ban"
  | "wave"
  | "eye"
  | "shield"
  | "calm"
  | "wind"
  | "lotus"
  | "fallback";

export interface IconDefinition {
  path?: string;
  paths?: string[];
  viewBox?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number | string;
  fillRule?: "nonzero" | "evenodd" | "inherit";
}

export type IconSource = string | IconDefinition;

export interface BaseIconProps {
  name?: IconName | string;
  token?: IconToken;
  path?: string;
  paths?: string[];
  viewBox?: string;
  size?: number | string;
  decorative?: boolean;
  ariaLabel?: string;
  className?: string;
}
