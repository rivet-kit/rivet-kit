/**
 * Contract specification for multi-line text input fields across all framework adapters.
 */
export interface BaseTextareaProps {
  /**
   * Visible row count of lines rendered within the textarea.
   * @default 3
   */
  rows?: number;
  /**
   * Visible column character width of the textarea.
   */
  cols?: number;
  /**
   * Whether the textarea automatically resizes its height to fit the text content.
   * @default false
   */
  autoResize?: boolean;
  /**
   * Placeholder string shown when empty.
   */
  placeholder?: string;
  /**
   * Whether the textarea is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether user input is required for form submission.
   * @default false
   */
  required?: boolean;
  /**
   * Whether the field is in an invalid error state.
   * @default false
   */
  invalid?: boolean;
}
