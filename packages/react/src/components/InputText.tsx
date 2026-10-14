import React from "react";
import type { BaseInputTextProps } from "@rivet-kit/core";

export interface InputTextProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">, BaseInputTextProps {}

export const InputText = React.forwardRef<HTMLInputElement, InputTextProps>(
  ({ className = "", size, invalid = false, type = "text", ...rest }, ref) => {
    const sizeClass =
      size === "small" ? "text-sm py-1.5 px-2.5" : size === "large" ? "text-base py-3 px-4" : "";
    const invalidClass = invalid ? "border-red-500 ring-1 ring-red-500" : "";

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
