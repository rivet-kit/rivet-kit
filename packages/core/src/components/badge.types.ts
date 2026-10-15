import type { ComponentSeverity, ComponentSize } from "../theme/theme.types";

export type SeverityLevel = ComponentSeverity | "error";

export interface BaseBadgeProps {
  value?: string | number;
  severity?: SeverityLevel;
  size?: ComponentSize | "small" | "large" | "xlarge";
}
