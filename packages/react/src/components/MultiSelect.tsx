import React, { useState, useRef, useEffect, useMemo, useId, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  applyFloatingPosition,
  restoreFocus,
  type BaseMultiSelectProps,
  type BaseSelectOption,
} from "@rivet-kit/core";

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
  showClear?: boolean;
  teleport?: boolean;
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
  showClear = false,
  teleport = true,
  invalid = false,
  emptyFilterMessage = "No results found",
  className = "",
  style,
  id,
  name,
  "aria-label": ariaLabel,
}: MultiSelectProps<TValue, TOption>) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const filterInputRef = useRef<HTMLInputElement>(null);
  const listboxId = `rivet-ms-${useId()}`;

  const getOptionLabel = useCallback(
    (opt: TOption): string => {
      if (typeof opt === "object" && opt !== null) {
        const record = opt as Record<string, unknown>;
        return String(record[optionLabel] ?? record.label ?? record.value ?? record.name ?? "");
      }
      return String(opt);
    },
    [optionLabel],
  );

  const getOptionValue = useCallback(
    (opt: TOption): TValue => {
      if (typeof opt === "object" && opt !== null) {
        const record = opt as Record<string, unknown>;
        return (record[optionValue] ??
          record.value ??
          record.label ??
          record.code ??
          opt) as TValue;
      }
      return opt as unknown as TValue;
    },
    [optionValue],
  );

  const filteredOptions = useMemo(() => {
    if (!filter || !filterText.trim()) return options;
    const q = filterText.toLowerCase();
    return options.filter((opt) => getOptionLabel(opt).toLowerCase().includes(q));
  }, [options, filter, filterText, getOptionLabel]);

  const repositionPanel = useCallback(() => {
    if (!teleport || !isOpen) return;
    if (triggerRef.current && panelRef.current) {
      applyFloatingPosition(triggerRef.current, panelRef.current, { matchWidth: true, offset: 4 });
    }
  }, [teleport, isOpen]);

  const openPanel = (initialIdx = 0) => {
    if (disabled) return;
    setIsOpen(true);
    setActiveIndex(
      filteredOptions.length > 0 ? Math.min(initialIdx, filteredOptions.length - 1) : -1,
    );
  };

  const closePanel = useCallback((returnFocus = false) => {
    setIsOpen(false);
    setActiveIndex(-1);
    setFilterText("");
    if (returnFocus && triggerRef.current) {
      restoreFocus(triggerRef.current);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    repositionPanel();
    if (filter && filterInputRef.current) {
      filterInputRef.current.focus();
    }

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (containerRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      closePanel(false);
    };

    document.addEventListener("click", handleClickOutside);
    if (teleport && typeof window !== "undefined") {
      window.addEventListener("scroll", repositionPanel, true);
      window.addEventListener("resize", repositionPanel);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
      if (teleport && typeof window !== "undefined") {
        window.removeEventListener("scroll", repositionPanel, true);
        window.removeEventListener("resize", repositionPanel);
      }
    };
  }, [isOpen, filter, teleport, repositionPanel, closePanel]);

  useEffect(() => {
    if (filteredOptions.length === 0) {
      setActiveIndex(-1);
    } else if (activeIndex >= filteredOptions.length) {
      setActiveIndex(0);
    }
  }, [filteredOptions.length, activeIndex]);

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

  const clearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    onChange?.([]);
  };

  const moveActive = (delta: number) => {
    const len = filteredOptions.length;
    if (len === 0) return;
    setActiveIndex((prev) => {
      if (prev < 0) return delta > 0 ? 0 : len - 1;
      return (prev + delta + len) % len;
    });
  };

  const handleTypeahead = (key: string) => {
    const len = filteredOptions.length;
    if (len === 0) return;
    const lower = key.toLowerCase();
    const start = activeIndex >= 0 ? (activeIndex + 1) % len : 0;
    for (let offset = 0; offset < len; offset += 1) {
      const idx = (start + offset) % len;
      if (getOptionLabel(filteredOptions[idx]).toLowerCase().startsWith(lower)) {
        setActiveIndex(idx);
        return;
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, inFilter = false) => {
    if (disabled) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) openPanel(0);
        else moveActive(1);
        return;
      case "ArrowUp":
        e.preventDefault();
        if (!isOpen) openPanel(Math.max(0, filteredOptions.length - 1));
        else moveActive(-1);
        return;
      case "Home":
        if (isOpen && !inFilter && filteredOptions.length > 0) {
          e.preventDefault();
          setActiveIndex(0);
        }
        return;
      case "End":
        if (isOpen && !inFilter && filteredOptions.length > 0) {
          e.preventDefault();
          setActiveIndex(filteredOptions.length - 1);
        }
        return;
      case "Enter":
        e.preventDefault();
        if (!isOpen) openPanel(0);
        else if (activeIndex >= 0 && activeIndex < filteredOptions.length) {
          toggleItem(getOptionValue(filteredOptions[activeIndex]));
        }
        return;
      case " ":
        if (inFilter) return;
        e.preventDefault();
        if (!isOpen) openPanel(0);
        else if (activeIndex >= 0 && activeIndex < filteredOptions.length) {
          toggleItem(getOptionValue(filteredOptions[activeIndex]));
        }
        return;
      case "Escape":
        if (isOpen) {
          e.preventDefault();
          e.stopPropagation();
          closePanel(true);
        }
        return;
      case "Tab":
        if (isOpen) {
          closePanel(false);
        }
        return;
      default:
        if (!inFilter && isOpen && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          handleTypeahead(e.key);
        }
    }
  };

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
  }, [
    value,
    display,
    placeholder,
    maxSelectedLabels,
    selectedItemsLabel,
    options,
    disabled,
    getOptionLabel,
    getOptionValue,
  ]);

  const activeDescendant =
    isOpen && activeIndex >= 0 && activeIndex < filteredOptions.length
      ? `${listboxId}-opt-${activeIndex}`
      : undefined;

  const panelNode = isOpen ? (
    <div
      ref={panelRef}
      tabIndex={0}
      className={`hf-multiselect__panel rk-multiselect__panel ${teleport ? "hf-multiselect__panel--portal rk-multiselect__panel--portal" : ""}`.trim()}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => handleKeyDown(e, false)}
    >
      {filter && (
        <div className="hf-multiselect__filter-container">
          <input
            ref={filterInputRef}
            type="text"
            role="searchbox"
            aria-label={filterPlaceholder}
            className="hf-multiselect__filter"
            placeholder={filterPlaceholder}
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation();
              handleKeyDown(e, true);
            }}
          />
        </div>
      )}
      <ul
        id={listboxId}
        role="listbox"
        aria-multiselectable="true"
        className="hf-multiselect__items"
      >
        {filteredOptions.length === 0 ? (
          <li role="presentation" className="hf-multiselect__empty">
            {emptyFilterMessage}
          </li>
        ) : (
          filteredOptions.map((option, idx) => {
            const optVal = getOptionValue(option);
            const optLabel = getOptionLabel(option);
            const checked = isSelected(optVal);
            const isFocused = activeIndex === idx;

            return (
              <li
                key={idx}
                id={`${listboxId}-opt-${idx}`}
                role="option"
                tabIndex={-1}
                aria-selected={checked}
                className={`hf-multiselect__item ${checked ? "hf-multiselect__item--selected" : ""} ${isFocused ? "hf-multiselect__item--focused rk-multiselect__item--focused" : ""}`.trim()}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => toggleItem(optVal)}
              >
                <span className="hf-multiselect__checkbox" aria-hidden="true">
                  {checked ? "✓" : ""}
                </span>
                <span>{optLabel}</span>
              </li>
            );
          })
        )}
      </ul>
    </div>
  ) : null;

  return (
    <div
      ref={containerRef}
      id={id}
      style={style}
      className={`hf-multiselect rk-multiselect ${className}`.trim()}
    >
      <div
        ref={triggerRef}
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={activeDescendant}
        aria-haspopup="listbox"
        aria-disabled={disabled || undefined}
        aria-invalid={invalid || undefined}
        aria-label={ariaLabel}
        className="hf-multiselect__trigger"
        onClick={() => !disabled && (isOpen ? closePanel(false) : openPanel(0))}
        onKeyDown={(e) => handleKeyDown(e, false)}
      >
        {displayContent}
        <span className="hf-multiselect__actions rk-multiselect__actions">
          {showClear && Array.isArray(value) && value.length > 0 && !disabled && (
            <button
              type="button"
              className="hf-multiselect__clear rk-multiselect__clear"
              aria-label="Clear selection"
              onClick={clearSelection}
            >
              ×
            </button>
          )}
          <span className="hf-multiselect__icon" aria-hidden="true">
            ▼
          </span>
        </span>
      </div>

      {panelNode &&
        (teleport && typeof document !== "undefined"
          ? createPortal(panelNode, document.body)
          : panelNode)}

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
