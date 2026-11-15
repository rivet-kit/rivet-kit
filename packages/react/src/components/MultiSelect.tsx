import React, { useState, useRef, useEffect, useMemo } from "react";
import type { BaseMultiSelectProps, BaseSelectOption } from "@rivet-kit/core";

export interface MultiSelectProps<
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
> extends BaseMultiSelectProps<TOption> {
  value?: TValue[];
  onChange?: (value: TValue[]) => void;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  name?: string;
  "aria-label"?: string;
  display?: "comma" | "chip";
  emptyFilterMessage?: string;
}

export const MultiSelect = <
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
>({
  value = [],
  onChange,
  options = [],
  optionLabel = "label",
  optionValue = "value",
  placeholder = "Select items",
  disabled = false,
  filter = false,
  filterPlaceholder = "Search...",
  maxSelectedLabels = 3,
  selectedItemsLabel,
  display = "comma",
  emptyFilterMessage = "No results found",
  className = "",
  style,
  id,
  name,
  "aria-label": ariaLabel,
}: MultiSelectProps<TValue, TOption>) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const filterInputRef = useRef<HTMLInputElement>(null);

  // Focus filter input on open
  useEffect(() => {
    if (isOpen && filter && filterInputRef.current) {
      filterInputRef.current.focus();
    }
    if (!isOpen) {
      setFilterText("");
    }
  }, [isOpen, filter]);

  // Click outside & Escape dismissal
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const getOptionLabel = (opt: TOption): string => {
    if (typeof opt === "object" && opt !== null) {
      const record = opt as Record<string, unknown>;
      return String(record[optionLabel] ?? record.label ?? record.value ?? record.name ?? "");
    }
    return String(opt);
  };

  const getOptionValue = (opt: TOption): TValue => {
    if (typeof opt === "object" && opt !== null) {
      const record = opt as Record<string, unknown>;
      return (record[optionValue] ?? record.value ?? record.label ?? record.code ?? opt) as TValue;
    }
    return opt as unknown as TValue;
  };

  const isSelected = (val: TValue): boolean => {
    return Array.isArray(value) && value.includes(val);
  };

  const toggleItem = (val: TValue) => {
    if (disabled) return;
    const current = Array.isArray(value) ? [...value] : [];
    const idx = current.indexOf(val);
    if (idx > -1) {
      current.splice(idx, 1);
    } else {
      current.push(val);
    }
    onChange?.(current);
  };

  const removeItem = (val: TValue, e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    const current = Array.isArray(value) ? value.filter((v) => v !== val) : [];
    onChange?.(current);
  };

  const filteredOptions = useMemo(() => {
    if (!filter || !filterText.trim()) return options;
    const q = filterText.toLowerCase();
    return options.filter((opt) => getOptionLabel(opt).toLowerCase().includes(q));
  }, [options, filter, filterText, optionLabel]);

  // Compute summary display
  const displayContent = useMemo(() => {
    if (!Array.isArray(value) || value.length === 0) {
      return <span className="hf-multiselect__label">{placeholder}</span>;
    }

    if (display === "chip") {
      return (
        <div className="hf-multiselect__chips">
          {value.map((v, i) => {
            const matchedOpt = options.find((o) => getOptionValue(o) === v);
            const label = matchedOpt ? getOptionLabel(matchedOpt) : String(v);
            return (
              <span key={`${String(v)}-${i}`} className="hf-chip hf-chip--removable">
                <span className="hf-chip__label">{label}</span>
                {!disabled && (
                  <button
                    type="button"
                    className="hf-chip__remove"
                    aria-label={`Remove ${label}`}
                    onClick={(e) => removeItem(v, e)}
                  >
                    ×
                  </button>
                )}
              </span>
            );
          })}
        </div>
      );
    }

    if (value.length <= maxSelectedLabels) {
      const labels = value.map((v) => {
        const matched = options.find((o) => getOptionValue(o) === v);
        return matched ? getOptionLabel(matched) : String(v);
      });
      return <span className="hf-multiselect__label">{labels.join(", ")}</span>;
    }

    const summaryText = selectedItemsLabel
      ? selectedItemsLabel.replace("{0}", String(value.length))
      : `${value.length} items selected`;

    return <span className="hf-multiselect__label">{summaryText}</span>;
  }, [value, display, placeholder, maxSelectedLabels, selectedItemsLabel, options, disabled]);

  return (
    <div
      ref={containerRef}
      id={id}
      style={style}
      className={`hf-multiselect rk-multiselect ${className}`.trim()}
    >
      <div
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-disabled={disabled || undefined}
        aria-label={ariaLabel}
        className="hf-multiselect__trigger"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(!isOpen);
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setIsOpen(true);
          } else if (e.key === "Escape") {
            setIsOpen(false);
          }
        }}
      >
        {displayContent}
        <span className="hf-multiselect__icon">▼</span>
      </div>

      {isOpen && (
        <div role="listbox" aria-multiselectable="true" className="hf-multiselect__panel">
          {filter && (
            <div className="hf-multiselect__filter-container">
              <input
                ref={filterInputRef}
                type="text"
                role="searchbox"
                className="hf-multiselect__filter"
                placeholder={filterPlaceholder}
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setIsOpen(false);
                  }
                }}
              />
            </div>
          )}
          <ul className="hf-multiselect__items">
            {filteredOptions.length === 0 ? (
              <li className="hf-multiselect__empty">{emptyFilterMessage}</li>
            ) : (
              filteredOptions.map((option, idx) => {
                const optVal = getOptionValue(option);
                const optLabel = getOptionLabel(option);
                const checked = isSelected(optVal);

                return (
                  <li
                    key={idx}
                    role="option"
                    tabIndex={0}
                    aria-selected={checked}
                    className={`hf-multiselect__item ${checked ? "hf-multiselect__item--selected" : ""}`.trim()}
                    onClick={() => toggleItem(optVal)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleItem(optVal);
                      }
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      readOnly
                      tabIndex={-1}
                      className="hf-multiselect__checkbox"
                    />
                    <span>{optLabel}</span>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}

      {/* Hidden native select for form serialization interoperability */}
      <select
        multiple
        aria-hidden="true"
        tabIndex={-1}
        name={name}
        value={Array.isArray(value) ? value.map(String) : []}
        onChange={() => {}}
        style={{ display: "none" }}
      >
        {options.map((opt, i) => {
          const val = getOptionValue(opt);
          return <option key={`${String(val)}-${i}`} value={String(val)} />;
        })}
      </select>
    </div>
  );
};

export default MultiSelect;
