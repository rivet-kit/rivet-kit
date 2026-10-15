import type { ComponentSeverity } from "../theme/theme.types";

export interface BaseInlineMessageProps {
  severity?: ComponentSeverity | "error";
  icon?: string;
}
