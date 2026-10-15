/**
 * Contract specification for Password inputs with secure masking across all framework adapters.
 */
export interface BasePasswordProps {
  /**
   * Whether to display a password strength estimation meter or feedback popup.
   * @default false
   */
  feedback?: boolean;
  /**
   * Whether to render an interactive eye icon button to toggle password mask visibility.
   * @default true
   */
  toggleMask?: boolean;
  /**
   * Placeholder string shown when input is empty.
   */
  placeholder?: string;
  /**
   * Whether the password input is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether user input is required for form submission.
   * @default false
   */
  required?: boolean;
  /**
   * Whether the password field is in an invalid error state.
   * @default false
   */
  invalid?: boolean;
}
