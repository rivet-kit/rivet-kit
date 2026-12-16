import {
  applyFloatingPosition,
  restoreFocus,
  type BaseMultiSelectProps,
  type BaseSelectOption,
} from "@rivet-kit/core";
import type { JSX } from "solid-js";
import {
  For,
  Show,
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  onCleanup,
} from "solid-js";
import { Portal } from "solid-js/web";

export interface MultiSelectProps<
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
> extends BaseMultiSelectProps<TOption> {
  value?: TValue[];
  onChange?: (value: TValue[]) => void;
  id?: string;
  name?: string;
  display?: "comma" | "chip";
  showClear?: boolean;
  teleport?: boolean;
  emptyFilterMessage?: string;
  class?: string;
  className?: string;
}

/**
 * Accessible multi-selection dropdown with optional filtering, chip display, and body portalling.
 */
export function MultiSelect<
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
>(props: MultiSelectProps<TValue, TOption>): JSX.Element {
  const [isOpen, setIsOpen] = createSignal(false);
  const [filterText, setFilterText] = createSignal("");
  const [activeIndex, setActiveIndex] = createSignal(-1);

  let rootRef: HTMLDivElement | undefined = undefined;
  let triggerRef: HTMLDivElement | undefined = undefined;
  let panelRef: HTMLDivElement | undefined = undefined;
  const listboxId = `rivet-ms-${createUniqueId()}`;

  const optionLabelKey = () => props.optionLabel || "label";
  const optionValueKey = () => props.optionValue || "value";
  const useTeleport = () => props.teleport !== false;

  const getOptionLabel = (opt: TOption): string => {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return String(rec[optionLabelKey()] ?? rec.label ?? rec.value ?? rec.name ?? "");
    }
    return String(opt);
  };

  const getOptionValue = (opt: TOption): TValue => {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return (rec[optionValueKey()] ?? rec.value ?? rec.label ?? opt) as TValue;
    }
    return opt as unknown as TValue;
  };

  const getLabelForValue = (val: TValue): string => {
    const matched = (props.options || []).find((o) => getOptionValue(o) === val);
    return matched !== undefined ? getOptionLabel(matched) : String(val);
  };

  const isSelected = (val: TValue): boolean => {
    return Array.isArray(props.value) && props.value.includes(val);
  };

  const toggleItem = (val: TValue) => {
    if (props.disabled) return;
    const current = Array.isArray(props.value) ? [...props.value] : [];
    const idx = current.indexOf(val);
    if (idx > -1) {
      current.splice(idx, 1);
    } else {
      current.push(val);
    }
    props.onChange?.(current);
  };

  const removeItem = (val: TValue, e: MouseEvent) => {
    e.stopPropagation();
    if (props.disabled) return;
    const current = Array.isArray(props.value) ? props.value.filter((v) => v !== val) : [];
    props.onChange?.(current);
  };

  const clearSelection = (e: MouseEvent) => {
    e.stopPropagation();
    if (props.disabled) return;
    props.onChange?.([]);
  };

  const filteredOptions = createMemo(() => {
    const opts = props.options || [];
    const q = filterText().trim().toLowerCase();
    if (!props.filter || !q) return opts;
    return opts.filter((opt) => getOptionLabel(opt).toLowerCase().includes(q));
  });

  const summaryLabel = createMemo(() => {
    const vals = props.value || [];
    if (vals.length === 0) return props.placeholder || "Select items";
    const maxLabels = props.maxSelectedLabels ?? 3;
    if (vals.length <= maxLabels) {
      return vals.map(getLabelForValue).join(", ");
    }
    return props.selectedItemsLabel
      ? props.selectedItemsLabel.replace("{0}", String(vals.length))
      : `${vals.length} items selected`;
  });

  const repositionPanel = () => {
    if (!useTeleport() || !isOpen() || !triggerRef || !panelRef) return;
    applyFloatingPosition(triggerRef, panelRef, { matchWidth: true, offset: 4 });
  };

  const openPanel = (initialIdx = 0) => {
    if (props.disabled) return;
    setIsOpen(true);
    const len = filteredOptions().length;
    setActiveIndex(len > 0 ? Math.min(initialIdx, len - 1) : -1);
  };

  const closePanel = (returnFocus = false) => {
    if (!isOpen()) return;
    setIsOpen(false);
    setActiveIndex(-1);
    setFilterText("");
    if (returnFocus && triggerRef) {
      restoreFocus(triggerRef);
    }
  };

  const moveActive = (delta: number) => {
    const len = filteredOptions().length;
    if (len === 0) return;
    setActiveIndex((prev) => (prev < 0 ? (delta > 0 ? 0 : len - 1) : (prev + delta + len) % len));
  };

  const handleKeyDown = (e: KeyboardEvent, inFilter = false) => {
    if (props.disabled) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen()) openPanel(0);
      else moveActive(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen()) openPanel(Math.max(0, filteredOptions().length - 1));
      else moveActive(-1);
    } else if (e.key === "Home" && isOpen() && !inFilter && filteredOptions().length > 0) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End" && isOpen() && !inFilter && filteredOptions().length > 0) {
      e.preventDefault();
      setActiveIndex(filteredOptions().length - 1);
    } else if (e.key === "Enter" || (!inFilter && e.key === " ")) {
      e.preventDefault();
      if (!isOpen()) openPanel(0);
      else if (activeIndex() >= 0 && activeIndex() < filteredOptions().length) {
        toggleItem(getOptionValue(filteredOptions()[activeIndex()]));
      }
    } else if (e.key === "Escape" && isOpen()) {
      e.preventDefault();
      e.stopPropagation();
      closePanel(true);
    } else if (e.key === "Tab" && isOpen()) {
      closePanel(false);
    }
  };

  createEffect(() => {
    if (!isOpen() || typeof document === "undefined") return;
    queueMicrotask(() => repositionPanel());

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (rootRef?.contains(target) || panelRef?.contains(target)) return;
      closePanel(false);
    };

    document.addEventListener("click", onDocClick);
    if (useTeleport() && typeof window !== "undefined") {
      window.addEventListener("scroll", repositionPanel, true);
      window.addEventListener("resize", repositionPanel);
    }
    onCleanup(() => {
      document.removeEventListener("click", onDocClick);
      if (useTeleport() && typeof window !== "undefined") {
        window.removeEventListener("scroll", repositionPanel, true);
        window.removeEventListener("resize", repositionPanel);
      }
    });
  });

  const renderPanel = () => (
    <div
      ref={(el) => {
        panelRef = el;
      }}
      tabIndex={0}
      class={`hf-multiselect__panel rk-multiselect__panel ${useTeleport() ? "hf-multiselect__panel--portal rk-multiselect__panel--portal" : ""}`.trim()}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => handleKeyDown(e, false)}
    >
      <Show when={props.filter}>
        <div class="hf-multiselect__filter-container">
          <input
            type="text"
            role="searchbox"
            aria-label={props.filterPlaceholder || "Search..."}
            class="hf-multiselect__filter"
            placeholder={props.filterPlaceholder || "Search..."}
            value={filterText()}
            onInput={(e) => setFilterText((e.target as HTMLInputElement).value)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation();
              handleKeyDown(e, true);
            }}
          />
        </div>
      </Show>
      <ul id={listboxId} role="listbox" aria-multiselectable="true" class="hf-multiselect__items">
        <Show
          when={filteredOptions().length > 0}
          fallback={
            <li role="presentation" class="hf-multiselect__empty">
              {props.emptyFilterMessage || "No results found"}
            </li>
          }
        >
          <For each={filteredOptions()}>
            {(option, idx) => {
              const optVal = () => getOptionValue(option);
              const optLabel = () => getOptionLabel(option);
              const checked = () => isSelected(optVal());
              const isFocused = () => activeIndex() === idx();
              return (
                <li
                  id={`${listboxId}-opt-${idx()}`}
                  role="option"
                  tabIndex={-1}
                  aria-selected={checked()}
                  class={`hf-multiselect__item ${checked() ? "hf-multiselect__item--selected" : ""} ${isFocused() ? "hf-multiselect__item--focused rk-multiselect__item--focused" : ""}`.trim()}
                  onMouseEnter={() => setActiveIndex(idx())}
                  onClick={() => toggleItem(optVal())}
                >
                  <span class="hf-multiselect__checkbox" aria-hidden="true">
                    {checked() ? "✓" : ""}
                  </span>
                  <span>{optLabel()}</span>
                </li>
              );
            }}
          </For>
        </Show>
      </ul>
    </div>
  );

  return (
    <div
      ref={(el) => {
        rootRef = el;
      }}
      id={props.id}
      class={`hf-multiselect rk-multiselect ${props.className || props.class || ""}`.trim()}
    >
      <div
        ref={(el) => {
          triggerRef = el;
        }}
        role="combobox"
        tabIndex={props.disabled ? -1 : 0}
        aria-expanded={isOpen()}
        aria-controls={listboxId}
        aria-activedescendant={
          isOpen() && activeIndex() >= 0 ? `${listboxId}-opt-${activeIndex()}` : undefined
        }
        aria-haspopup="listbox"
        aria-disabled={props.disabled || undefined}
        aria-invalid={props.invalid || undefined}
        class="hf-multiselect__trigger"
        onClick={() => !props.disabled && (isOpen() ? closePanel(false) : openPanel(0))}
        onKeyDown={(e) => handleKeyDown(e, false)}
      >
        <Show
          when={props.display === "chip" && (props.value || []).length > 0}
          fallback={<span class="hf-multiselect__label">{summaryLabel()}</span>}
        >
          <div class="hf-multiselect__chips">
            <For each={props.value || []}>
              {(val) => (
                <span class="hf-chip hf-chip--removable">
                  <span class="hf-chip__label">{getLabelForValue(val)}</span>
                  <Show when={!props.disabled}>
                    <button
                      type="button"
                      class="hf-chip__remove"
                      aria-label={`Remove ${getLabelForValue(val)}`}
                      onClick={(e) => removeItem(val, e)}
                    >
                      ×
                    </button>
                  </Show>
                </span>
              )}
            </For>
          </div>
        </Show>
        <span class="hf-multiselect__actions rk-multiselect__actions">
          <Show when={props.showClear && (props.value || []).length > 0 && !props.disabled}>
            <button
              type="button"
              class="hf-multiselect__clear rk-multiselect__clear"
              aria-label="Clear selection"
              onClick={clearSelection}
            >
              ×
            </button>
          </Show>
          <span class="hf-multiselect__icon" aria-hidden="true">
            ▼
          </span>
        </span>
      </div>

      <Show when={isOpen()}>
        <Show when={useTeleport() && typeof document !== "undefined"} fallback={renderPanel()}>
          <Portal>{renderPanel()}</Portal>
        </Show>
      </Show>
    </div>
  );
}

export const RkMultiSelect = MultiSelect;
export default MultiSelect;
