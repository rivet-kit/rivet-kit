import type { IconName, IconToken } from "../icons/icon.types";

export interface BaseHfIconProps {
  name?: IconName | string;
  token?: IconToken;
  path?: string;
  paths?: string[];
  viewBox?: string;
  size?: string | number;
  stroke?: string;
  strokeWidth?: number | string;
  decorative?: boolean;
  ariaLabel?: string;
  className?: string;
  class?: string;
}
