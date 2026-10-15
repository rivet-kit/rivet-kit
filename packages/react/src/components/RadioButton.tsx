import React from "react";
import type { BaseRadioButtonProps } from "@rivet-kit/core";

export interface RadioButtonProps<TValue = string | number | readonly string[]>
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">,
    BaseRadioButtonProps<TValue> {
  checked?: boolean;
  onChange?: (value: TValue | undefined) => void;
}

export const RadioButton = <TValue extends string | number | readonly string[] = string>({
  checked = false,
  onChange,
  value,
  name,
  disabled,
  className = "",
  ...rest
}: RadioButtonProps<TValue>) => {
  return (
    <input
      type="radio"
      checked={checked}
      value={value}
      name={name}
      disabled={disabled}
      onChange={() => onChange?.(value)}
      className={`hf-radio ${className}`.trim()}
      {...rest}
    />
  );
};

export default RadioButton;
