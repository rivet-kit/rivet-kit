export interface BaseSelectOption<TValue = unknown> {
  label: string;
  value: TValue;
  disabled?: boolean;
  [key: string]: unknown;
}

export interface BaseSelectProps<TOption = BaseSelectOption> {
  options?: TOption[];
  optionLabel?: string;
  optionValue?: string;
  placeholder?: string;
  disabled?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  size?: "small" | "large" | string;
  invalid?: boolean;
}

export type SelectOption<TValue = unknown> = BaseSelectOption<TValue>;
