export type SeverityLevel =
  | "info"
  | "success"
  | "warn"
  | "danger"
  | "secondary"
  | "contrast"
  | string;

export interface BaseBadgeProps {
  value?: string | number;
  severity?: SeverityLevel;
  size?: "small" | "large" | "xlarge" | string;
}
