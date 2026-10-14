import React from "react";
import type { BaseCheckboxProps } from "@rivet-kit/core";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange">, BaseCheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  onChange,
  disabled,
  className = "",
  ...rest
}) => {
  return (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.checked)}
      className={`hf-checkbox ${className}`.trim()}
      {...rest}
    />
  );
};

export default Checkbox;
