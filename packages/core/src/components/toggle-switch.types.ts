/**
 * Contract specification for ToggleSwitch (InputSwitch) components across all framework adapters.
 */
export interface BaseToggleSwitchProps {
  /**
   * Whether the toggle switch is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * Form control name submitted when part of a native form.
   */
  name?: string;
  /**
   * Whether user activation is required for form submission.
   * @default false
   */
  required?: boolean;
}
