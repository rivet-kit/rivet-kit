/**
 * Generic option item contract for Select and MultiSelect components.
 *
 * @template TValue Value type carried by the option.
 */
export interface BaseSelectOption<TValue = unknown> {
  /**
   * User-facing label text rendered for this option.
   */
  label: string;
  /**
   * Value submitted or bound to form state when selected.
   */
  value: TValue;
  /**
   * Whether this individual option is disabled and non-selectable.
   * @default false
   */
  disabled?: boolean;
  [key: string]: unknown;
}

/**
 * Contract specification for single-select dropdown components across all framework adapters.
 *
 * @template TOption Type of option items accepted by the select component.
 */
export interface BaseSelectProps<TOption = BaseSelectOption> {
  /**
   * Array of selectable options or primitive values.
   */
  options?: TOption[];
  /**
   * Property name to use as label when options are complex objects.
   * @default 'label'
   */
  optionLabel?: string;
  /**
   * Property name to use as value when options are complex objects.
   * @default 'value'
   */
  optionValue?: string;
  /**
   * Default placeholder text displayed when no option has been chosen.
   */
  placeholder?: string;
  /**
   * Whether the select component is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether to display an inline search filter input inside the dropdown panel.
   * @default false
   */
  filter?: boolean;
  /**
   * Placeholder string displayed in the search filter input.
   */
  filterPlaceholder?: string;
  /**
   * Sizing scale of the select element.
   */
  size?: "small" | "large" | string;
  /**
   * Whether the select component is in an invalid error state.
   * @default false
   */
  invalid?: boolean;
}

/**
 * Convenience alias for BaseSelectOption.
 */
export type SelectOption<TValue = unknown> = BaseSelectOption<TValue>;
