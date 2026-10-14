import React from "react";
import type { BaseSelectOption as SelectOption, BaseSelectProps } from "@rivet-kit/core";

export type { SelectOption };

export interface SelectProps
  extends
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "value" | "onChange" | "size">,
    BaseSelectProps {
  value?: any;
  onChange?: (value: any) => void;
}

export const Select: React.FC<SelectProps> = ({
  value,
  onChange,
  options = [],
  optionLabel,
  optionValue,
  placeholder,
  disabled = false,
  className = "",
  size: _size,
  ...rest
}) => {
  const resolveValue = (opt: any) => {
    if (typeof opt === "object" && opt !== null) {
      return optionValue ? opt[optionValue] : (opt.value ?? opt.label ?? "");
    }
    return opt;
  };

  const resolveLabel = (opt: any) => {
    if (typeof opt === "object" && opt !== null) {
      return optionLabel ? opt[optionLabel] : (opt.label ?? String(opt.value ?? ""));
    }
    return String(opt);
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    onChange?.(val);
  };

  return (
    <select
      value={value ?? ""}
      onChange={handleChange}
      disabled={disabled}
      className={`hf-select hf-input ${className}`.trim()}
      {...rest}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt, i) => {
        const val = resolveValue(opt);
        const label = resolveLabel(opt);
        return (
          <option key={`${String(val)}-${i}`} value={val}>
            {label}
          </option>
        );
      })}
    </select>
  );
};

export default Select;
