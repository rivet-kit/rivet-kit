import React, { useState, useRef, useEffect, useMemo, useId, useCallback } from "react";
import { createPortal } from "react-dom";
import { restoreFocus, type BaseMultiSelectProps, type BaseSelectOption } from "@rivet-kit/core";
import { useFloatingPortal } from "../hooks/useFloatingPortal";
import { MultiSelectPanel } from "./multiselect/MultiSelectPanel";

/**
 * Props for the React `MultiSelect` combobox component.
 */
export interface MultiSelectProps<
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
> extends BaseMultiSelectProps<TOption> {
  /** Currently selected option values. */
  value?: TValue[];
  /** Callback fired when the selected values array changes. */
  onChange?: (value: TValue[]) => void;
  /** Additional CSS class names applied to the root element. */
  className?: string;
  /** Inline styles applied to the root element. */
  style?: React.CSSProperties;
  /** Optional DOM id applied to the root element. */
  id?: string;
  /** Optional form field name used on the hidden native `<select multiple>` mirror. */
  name?: string;
  /** Accessible label for the combobox trigger. */
  "aria-label"?: string;
  /** Presentation mode for selected values (`"comma"` or `"chip"`). */
  display?: "comma" | "chip";
  /** Renders a clear-all button when one or more items are selected. */
  showClear?: boolean;
  /** Portals the dropdown panel into `document.body` to avoid overflow clipping. @default true */
  teleport?: boolean;
  /** Empty-state message displayed when filtering matches zero options. */
  emptyFilterMessage?: string;
}

/**
 * Accessible multi-value combobox with optional search filter, chip display,
 * clear-all button, WAI-ARIA keyboard navigation, and body-portalled listbox.
 */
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

  const handleOutsideClick = useCallback(() => closePanel(false), [closePanel]);

  useFloatingPortal({
    isOpen,
    teleport,
    anchorRef: triggerRef,
    panelRef,
    containerRef,
    onOutsideClick: handleOutsideClick,
    positionOptions: { matchWidth: true, offset: 4 },
  });

  useEffect(() => {
    if (isOpen && filter && filterInputRef.current) {
      filterInputRef.current.focus();
    }
  }, [isOpen, filter]);

  useEffect(() => {
    if (filteredOptions.length === 0) {
      setActiveIndex(-1);
    } else if (activeIndex >= filteredOptions.length) {
      setActiveIndex(0);
    }
  }, [filteredOptions.length, activeIndex]);

  const isSelected = (val: TValue): boolean => Array.isArray(value) && value.includes(val);

  const toggleItem = (val: TValue) => {
    if (disabled) return;
    const current = Array.isArray(value) ? [...value] : [];
    const idx = current.indexOf(val);
    if (idx > -1) current.splice(idx, 1);
    else current.push(val);
    onChange?.(current);
  };

  const removeItem = (val: TValue, e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    onChange?.(Array.isArray(value) ? value.filter((v) => v !== val) : []);
  };

  const clearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    onChange?.([]);
  };

  const moveActive = (delta: number) => {
    const len = filteredOptions.length;
    if (len === 0) return;
    setActiveIndex((prev) => (prev < 0 ? (delta > 0 ? 0 : len - 1) : (prev + delta + len) % len));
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
        if (isOpen) closePanel(false);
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
    <MultiSelectPanel
      panelRef={panelRef}
      filterInputRef={filterInputRef}
      listboxId={listboxId}
      teleport={teleport}
      filter={filter}
      filterPlaceholder={filterPlaceholder}
      filterText={filterText}
      emptyFilterMessage={emptyFilterMessage}
      filteredOptions={filteredOptions}
      activeIndex={activeIndex}
      getOptionLabel={getOptionLabel}
      getOptionValue={getOptionValue}
      isSelected={isSelected}
      onFilterChange={setFilterText}
      onActiveIndexChange={setActiveIndex}
      onToggleItem={toggleItem}
      onKeyDown={handleKeyDown}
    />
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
