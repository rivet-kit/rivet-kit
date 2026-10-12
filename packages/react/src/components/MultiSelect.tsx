import React from "react";

export interface MultiSelectProps {
  value?: any[];
  onChange?: (value: any[]) => void;
  options?: any[];
  optionLabel?: string;
  optionValue?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  value = [],
  onChange,
  options = [],
  optionLabel,
  optionValue,
  placeholder,
  disabled = false,
  className = "",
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
    const selected = Array.from(e.target.selectedOptions).map((opt) => opt.value);
    onChange?.(selected);
  };

  return (
    <select
      multiple
      value={value.map(String)}
      onChange={handleChange}
      disabled={disabled}
      className={`hf-select hf-input min-h-[5rem] ${className}`.trim()}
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
