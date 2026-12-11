import React, { type RefObject } from "react";

/**
 * Internal props for the portalled or inline `MultiSelect` dropdown listbox panel.
 */
export interface MultiSelectPanelProps<TValue, TOption> {
  panelRef: RefObject<HTMLDivElement | null>;
  filterInputRef: RefObject<HTMLInputElement | null>;
  listboxId: string;
  teleport: boolean;
  filter: boolean;
  filterPlaceholder: string;
  filterText: string;
  emptyFilterMessage: string;
  filteredOptions: TOption[];
  activeIndex: number;
  getOptionLabel: (opt: TOption) => string;
  getOptionValue: (opt: TOption) => TValue;
  isSelected: (val: TValue) => boolean;
  onFilterChange: (text: string) => void;
  onActiveIndexChange: (idx: number) => void;
  onToggleItem: (val: TValue) => void;
  onKeyDown: (e: React.KeyboardEvent, inFilter: boolean) => void;
}

/**
 * Dropdown listbox panel for `MultiSelect`, supporting optional search filtering
 * and WAI-ARIA `listbox`/`option` keyboard navigation.
 */
export function MultiSelectPanel<TValue, TOption>({
  panelRef,
  filterInputRef,
  listboxId,
  teleport,
  filter,
  filterPlaceholder,
  filterText,
  emptyFilterMessage,
  filteredOptions,
  activeIndex,
  getOptionLabel,
  getOptionValue,
  isSelected,
  onFilterChange,
  onActiveIndexChange,
  onToggleItem,
  onKeyDown,
}: MultiSelectPanelProps<TValue, TOption>) {
  return (
    <div
      ref={panelRef}
      tabIndex={0}
      className={`hf-multiselect__panel rk-multiselect__panel ${teleport ? "hf-multiselect__panel--portal rk-multiselect__panel--portal" : ""}`.trim()}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => onKeyDown(e, false)}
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
            onChange={(e) => onFilterChange(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation();
              onKeyDown(e, true);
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
                onMouseEnter={() => onActiveIndexChange(idx)}
                onClick={() => onToggleItem(optVal)}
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
  );
}
