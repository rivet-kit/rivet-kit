/**
 * Contract specification for RadioButton components across all framework adapters.
 *
 * @template TValue Value type carried by the radio option.
 */
export interface BaseRadioButtonProps<TValue = string | number | readonly string[]> {
  /**
   * Common group name shared by all mutually-exclusive radio buttons.
   */
  name?: string;
  /**
   * Value submitted or bound to form state when selected.
   */
  value?: TValue;
  /**
   * Whether the radio option is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
}
