import React from "react";
import type { BaseMultiSelectProps, BaseSelectOption } from "@rivet-kit/core";

export interface MultiSelectProps<
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
>
  extends
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "value" | "onChange" | "size">,
    BaseMultiSelectProps<TOption> {
  value?: TValue[];
  onChange?: (value: string[]) => void;
  className?: string;
}

export const MultiSelect = <
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
>({
  value = [],
  onChange,
  options = [],
  optionLabel,
  optionValue,
  placeholder,
  disabled = false,
  className = "",
  size: _size,
  ...rest
}: MultiSelectProps<TValue, TOption>) => {
  const resolveValue = (opt: TOption): unknown => {
    if (typeof opt === "object" && opt !== null) {
      const record = opt as Record<string, unknown>;
      return optionValue ? record[optionValue] : (record.value ?? record.label ?? "");
    }
    return opt;
  };

  const resolveLabel = (opt: TOption): string => {
    if (typeof opt === "object" && opt !== null) {
      const record = opt as Record<string, unknown>;
      return String(optionLabel ? record[optionLabel] : (record.label ?? record.value ?? ""));
    }
    return String(opt);
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(e.target.selectedOptions).map((opt) => opt.value);
    onChange?.(selected);
  };

  return (
    <select
      multiple
      aria-multiselectable="true"
      value={value.map(String)}
      onChange={handleChange}
      disabled={disabled}
      className={`hf-select hf-input min-h-[5rem] ${className}`.trim()}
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
          <option key={`${String(val)}-${i}`} value={String(val)}>
            {label}
          </option>
        );
      })}
    </select>
  );
};

export default MultiSelect;
