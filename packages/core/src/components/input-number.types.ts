/**
 * Contract specification for numerical input controls across all framework adapters.
 */
export interface BaseInputNumberProps {
  /**
   * Minimum permitted numerical value.
   */
  min?: number;
  /**
   * Maximum permitted numerical value.
   */
  max?: number;
  /**
   * Incremental step interval when adjusting value with step buttons or arrow keys.
   * @default 1
   */
  step?: number;
  /**
   * Placeholder string shown when the input field is empty.
   */
  placeholder?: string;
  /**
   * Whether the input control is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * Sizing scale of the number input control.
   */
  size?: "small" | "large" | string;
  /**
   * Whether the field is in an invalid state, applying error borders and ARIA invalid attributes.
   * @default false
   */
  invalid?: boolean;
}
