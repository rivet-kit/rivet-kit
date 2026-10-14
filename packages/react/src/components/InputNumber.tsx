import React from "react";
import type { BaseInputNumberProps } from "@rivet-kit/core";

export interface InputNumberProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "size" | "min" | "max" | "step">,
    BaseInputNumberProps {
  value?: number;
  onChange?: (value: number | undefined) => void;
}

export const InputNumber: React.FC<InputNumberProps> = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  className = "",
  disabled,
  size: _size,
  ...rest
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "") {
      onChange?.(undefined);
      return;
    }
    const parsed = Number(raw);
    if (!isNaN(parsed)) {
      onChange?.(parsed);
    }
  };

  return (
    <input
      type="number"
      value={value ?? ""}
      onChange={handleChange}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      className={`hf-input ${className}`.trim()}
      {...rest}
    />
  );
};

export default InputNumber;
