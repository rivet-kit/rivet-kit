import type { ComponentSeverity, ComponentSize } from "../theme/theme.types";

/**
 * Structural style presentation variant for Button elements.
 */
export type ButtonStyleVariant = "solid" | "outlined" | "ghost" | "link";

/**
 * Button visual variant.
 * @deprecated Prefer using `severity` for semantic color and `variant` for button style ('solid' | 'outlined' | 'ghost' | 'link').
 */
export type ButtonVariant = ButtonStyleVariant | ComponentSeverity | "warning";

/**
 * Standard semantic severity color scheme for buttons.
 */
export type ButtonSeverity = ComponentSeverity | "warning";

/**
 * Available button sizing scales.
 */
export type ButtonSize = ComponentSize | "small" | "large";

/**
 * Native HTML button element behaviors.
 */
export type ButtonType = "button" | "submit" | "reset";

/**
 * Contract specification for Button components across all framework adapters.
 */
export interface BaseButtonProps {
  /**
   * Text label displayed inside the button.
   */
  label?: string;
  /**
   * HTML button behavior type attribute.
   * @default 'button'
   */
  type?: ButtonType;
  /**
   * Whether the button is disabled and prevents user interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Structural style variant ('solid', 'outlined', 'ghost', 'link').
   * @default 'solid'
   */
  variant?: ButtonVariant;
  /**
   * Semantic color scheme ('primary', 'secondary', 'success', 'info', 'warn', 'danger', 'contrast').
   * @default 'primary'
   */
  severity?: ButtonSeverity;
  /**
   * Size scale of the button ('sm', 'md', 'lg', 'small', 'large').
   * @default 'md'
   */
  size?: ButtonSize;
  /**
   * Whether the button has fully pill-rounded border corners.
   * @default false
   */
  rounded?: boolean;
  /**
   * Whether the button is rendered as borderless and transparent text.
   * @default false
   */
  text?: boolean;
  /**
   * Icon glyph name rendered alongside or inside the button.
   */
  icon?: string;
  /**
   * Whether the button shows a loading spinner and disables user interaction.
   * @default false
   */
  loading?: boolean;
}
