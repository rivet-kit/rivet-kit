export type ButtonVariant = "primary" | "secondary" | "success" | "danger" | "ghost" | "link";
export type ButtonSeverity = "primary" | "secondary" | "success" | "warning" | "danger" | "info";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "small" | "large";
export type ButtonType = "button" | "submit" | "reset";

export interface BaseButtonProps {
  label?: string;
  type?: ButtonType;
  disabled?: boolean;
  variant?: ButtonVariant;
  severity?: ButtonSeverity;
  size?: ButtonSize;
  rounded?: boolean;
  text?: boolean;
  icon?: string;
  loading?: boolean;
}
