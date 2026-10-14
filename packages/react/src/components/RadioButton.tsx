import React from "react";
import type { BaseRadioButtonProps } from "@rivet-kit/core";

export interface RadioButtonProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">,
    BaseRadioButtonProps {
  checked?: boolean;
  onChange?: (value: any) => void;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  checked = false,
  onChange,
  value,
  name,
  disabled,
  className = "",
  ...rest
}) => {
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
