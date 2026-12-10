import type { BaseSelectOption } from "./select.types";

/**
 * Contract specification for MultiSelect dropdown components across all framework adapters.
 *
 * @template TOption Type of selectable option items.
 */
export interface BaseMultiSelectProps<TOption = BaseSelectOption> {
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
   * Placeholder string displayed when no selections have been made.
   */
  placeholder?: string;
  /**
   * Whether the multi-select input is disabled and non-interactive.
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
   * Maximum count of selected item labels to display as text before summarizing.
   * @default 3
   */
  maxSelectedLabels?: number;
  /**
   * Label format string used when selected items exceed maxSelectedLabels (e.g. '{0} items selected').
   */
  selectedItemsLabel?: string;
  /**
   * Sizing scale of the multi-select control.
   */
  size?: "small" | "large" | string;
  /**
   * Whether the multi-select is in an invalid error state.
   * @default false
   */
  invalid?: boolean;
  /**
   * Whether to show a clear selection button when at least one option is selected.
   * @default false
   */
  showClear?: boolean;
  /**
   * Presentation mode for selected values inside the trigger.
   * @default 'comma'
   */
  display?: "comma" | "chip";
  /**
   * Whether the dropdown listbox portals into `document.body` to avoid clipping in overflow containers.
   * @default true
   */
  teleport?: boolean;
}
