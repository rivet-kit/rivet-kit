import React from "react";
import type { BaseInputTextProps } from "@rivet-kit/core";

export interface InputTextProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">, BaseInputTextProps {}

export const InputText = React.forwardRef<HTMLInputElement, InputTextProps>(
  ({ className = "", size, invalid = false, type = "text", ...rest }, ref) => {
    const sizeClass = size ? `hf-input--${size}` : "";
    const invalidClass = invalid ? "hf-input--invalid" : "";

    return (
      <input
        ref={ref}
        type={type}
        className={`hf-input ${sizeClass} ${invalidClass} ${className}`.trim()}
        {...rest}
      />
    );
  },
);

InputText.displayName = "InputText";
export default InputText;
