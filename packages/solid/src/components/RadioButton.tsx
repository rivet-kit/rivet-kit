import type { BaseRadioButtonProps } from "@rivet-kit/core";
import type { JSX } from "solid-js";

export interface RadioButtonProps<
  TValue = string | number | string[],
> extends BaseRadioButtonProps<TValue> {
  id?: string;
  checked?: boolean;
  onChange?: (value: TValue | undefined) => void;
  class?: string;
  className?: string;
}

export function RadioButton<TValue extends string | number | string[] = string>(
  props: RadioButtonProps<TValue>,
): JSX.Element {
  return (
    <input
      id={props.id}
      type="radio"
      checked={props.checked ?? false}
      value={props.value}
      name={props.name}
      disabled={props.disabled}
      onChange={() => props.onChange?.(props.value)}
      class={`hf-radio rk-radio ${props.className || props.class || ""}`.trim()}
    />
  );
}

export const RkRadioButton = RadioButton;
export default RadioButton;
