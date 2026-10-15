import type { ComponentSeverity } from "../theme/theme.types";

export interface BaseMessageProps {
  severity?: ComponentSeverity | "error";
  closable?: boolean;
  icon?: string;
}
