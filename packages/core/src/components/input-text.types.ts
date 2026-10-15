/**
 * HTML inputmode attribute hints for mobile virtual keyboards.
 */
export type InputMode =
  | "none"
  | "text"
  | "tel"
  | "url"
  | "email"
  | "numeric"
  | "decimal"
  | "search";

/**
 * Contract specification for single-line text input fields across all framework adapters.
 */
export interface BaseInputTextProps {
  /**
   * Placeholder text shown when the input is empty.
   */
  placeholder?: string;
  /**
   * Whether the input is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether user input is required for form submission.
   * @default false
   */
  required?: boolean;
  /**
   * Browser autofill hint string.
   */
  autocomplete?: string;
  /**
   * Virtual keyboard layout hint for mobile devices.
   */
  inputmode?: InputMode;
  /**
   * Size scale of the input field ('small', 'large').
   */
  size?: "small" | "large" | string;
  /**
   * Whether the field is in an invalid state, applying error borders and ARIA invalid attributes.
   * @default false
   */
  invalid?: boolean;
}
