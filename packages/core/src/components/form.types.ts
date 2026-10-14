export type InputMode =
  | "none"
  | "text"
  | "tel"
  | "url"
  | "email"
  | "numeric"
  | "decimal"
  | "search";

export interface BaseInputTextProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  autocomplete?: string;
  inputmode?: InputMode;
  size?: "small" | "large" | string;
  invalid?: boolean;
}

export interface BaseInputNumberProps {
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  size?: "small" | "large" | string;
  invalid?: boolean;
}

export interface BaseSelectOption {
  label: string;
  value: any;
  disabled?: boolean;
  [key: string]: any;
}

export interface BaseSelectProps {
  options?: any[];
  optionLabel?: string;
  optionValue?: string;
  placeholder?: string;
  disabled?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  size?: "small" | "large" | string;
  invalid?: boolean;
}

export interface BaseMultiSelectProps {
  options?: any[];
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

export interface BaseCheckboxProps {
  binary?: boolean;
  disabled?: boolean;
  name?: string;
  required?: boolean;
}

export interface BaseRadioButtonProps {
  name?: string;
  value?: any;
  disabled?: boolean;
}

export interface BaseToggleSwitchProps {
  disabled?: boolean;
  name?: string;
  required?: boolean;
}

export interface BaseSliderProps {
  min?: number;
  max?: number;
  step?: number;
  range?: boolean;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
}

export interface BaseTextareaProps {
  rows?: number;
  cols?: number;
  autoResize?: boolean;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
}

export interface BasePasswordProps {
  feedback?: boolean;
  toggleMask?: boolean;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
}

export interface BaseRatingProps {
  stars?: number;
  cancel?: boolean;
  readonly?: boolean;
  disabled?: boolean;
}

export interface BaseKnobProps {
  min?: number;
  max?: number;
  step?: number;
  size?: number;
  strokeWidth?: number;
  valueColor?: string;
  rangeColor?: string;
  textColor?: string;
  valueTemplate?: string;
  disabled?: boolean;
  readonly?: boolean;
}
