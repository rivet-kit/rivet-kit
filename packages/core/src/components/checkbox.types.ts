/**
 * Contract specification for Checkbox selection controls across all framework adapters.
 */
export interface BaseCheckboxProps {
  /**
   * Whether to treat the checkbox as binary boolean toggle rather than an array member.
   * @default true
   */
  binary?: boolean;
  /**
   * Whether the checkbox input is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * Form control name submitted when part of a native form.
   */
  name?: string;
  /**
   * Whether user input is required for form submission.
   * @default false
   */
  required?: boolean;
}
