export interface BaseRadioButtonProps<TValue = string | number | readonly string[]> {
  name?: string;
  value?: TValue;
  disabled?: boolean;
}
