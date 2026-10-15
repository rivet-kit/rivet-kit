import type { ComponentSeverity } from "../theme/theme.types";

export interface BaseTagProps {
  value?: string;
  severity?: ComponentSeverity;
  rounded?: boolean;
  icon?: string;
}
