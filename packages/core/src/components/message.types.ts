export interface BaseMessageProps {
  severity?: "success" | "info" | "warn" | "error" | "secondary" | "contrast" | string;
  closable?: boolean;
  icon?: string;
}
