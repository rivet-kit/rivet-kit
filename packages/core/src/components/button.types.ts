import type { ComponentSeverity, ComponentSize } from "../theme/theme.types";

export type ButtonStyleVariant = "solid" | "outlined" | "ghost" | "link";

/**
 * Button visual variant.
 * @deprecated Prefer using `severity` for semantic color and `variant` for button style ('solid' | 'outlined' | 'ghost' | 'link').
 */
export type ButtonVariant = ButtonStyleVariant | ComponentSeverity | "warning";

/**
 * Standard semantic severity for buttons.
 */
export type ButtonSeverity = ComponentSeverity | "warning";

export type ButtonSize = ComponentSize | "small" | "large";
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
