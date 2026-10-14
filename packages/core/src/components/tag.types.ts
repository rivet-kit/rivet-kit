export interface BaseTagProps {
  value?: string;
  severity?: "success" | "info" | "warn" | "danger" | "secondary" | "contrast" | string;
  rounded?: boolean;
  icon?: string;
}
