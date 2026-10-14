import type { BaseSelectOption } from "./select.types";

export interface BaseMultiSelectProps<TOption = BaseSelectOption> {
  options?: TOption[];
  optionLabel?: string;
  optionValue?: string;
  placeholder?: string;
  disabled?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  maxSelectedLabels?: number;
  selectedItemsLabel?: string;
  size?: "small" | "large" | string;
  invalid?: boolean;
}
