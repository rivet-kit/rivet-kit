import React from "react";
import type { BaseSelectOption as SelectOption, BaseSelectProps } from "@rivet-kit/core";

export type { SelectOption };

export interface SelectProps
  extends
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "value" | "onChange" | "size">,
    BaseSelectProps {
  value?: string | number | readonly string[];
  onChange?: (value: string) => void;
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
  const resolveValue = (opt: unknown): string | number => {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return optionValue ? String(rec[optionValue] ?? "") : String(rec.value ?? rec.label ?? "");
    }
    return String(opt ?? "");
  };

  const resolveLabel = (opt: unknown): string => {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return optionLabel ? String(rec[optionLabel] ?? "") : String(rec.label ?? rec.value ?? "");
    }
    return String(opt ?? "");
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
