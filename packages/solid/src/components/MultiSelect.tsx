import type { BaseMultiSelectProps, BaseSelectOption } from "@rivet-kit/core";
import type { JSX } from "solid-js";
import { For, Show, createMemo, createSignal } from "solid-js";

export interface MultiSelectProps<
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
> extends BaseMultiSelectProps<TOption> {
  value?: TValue[];
  onChange?: (value: TValue[]) => void;
  id?: string;
  name?: string;
  display?: "comma" | "chip";
  emptyFilterMessage?: string;
  class?: string;
  className?: string;
}

export function MultiSelect<
  TValue = string | number,
  TOption = BaseSelectOption<TValue> | string | number | Record<string, unknown>,
>(props: MultiSelectProps<TValue, TOption>): JSX.Element {
  const [isOpen, setIsOpen] = createSignal(false);
  const [filterText, setFilterText] = createSignal("");

  const optionLabelKey = () => props.optionLabel || "label";
  const optionValueKey = () => props.optionValue || "value";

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

  const filteredOptions = createMemo(() => {
    const opts = props.options || [];
    const q = filterText().trim().toLowerCase();
    if (!props.filter || !q) return opts;
    return opts.filter((opt) => getOptionLabel(opt).toLowerCase().includes(q));
  });

  const summaryLabel = createMemo(() => {
    const vals = props.value || [];
    if (vals.length === 0) return props.placeholder || "Select items";
    const opts = props.options || [];
    const labels = vals.map((v) => {
      const matched = opts.find((o) => getOptionValue(o) === v);
      return matched ? getOptionLabel(matched) : String(v);
    });
    return labels.join(", ");
  });

  return (
    <div
      id={props.id}
      class={`hf-multiselect rk-multiselect ${props.className || props.class || ""}`.trim()}
    >
      <div
        role="combobox"
        tabIndex={props.disabled ? -1 : 0}
        aria-expanded={isOpen()}
        aria-haspopup="listbox"
        aria-disabled={props.disabled || undefined}
        class="hf-multiselect__trigger"
        onClick={() => !props.disabled && setIsOpen(!isOpen())}
      >
        <span class="hf-multiselect__label">{summaryLabel()}</span>
        <span class="hf-multiselect__icon">▼</span>
      </div>

      <Show when={isOpen()}>
        <div role="listbox" aria-multiselectable="true" class="hf-multiselect__panel">
          <Show when={props.filter}>
            <div class="hf-multiselect__filter-container">
              <input
                type="text"
                role="searchbox"
                class="hf-multiselect__filter"
                placeholder={props.filterPlaceholder || "Search..."}
                value={filterText()}
                onInput={(e) => setFilterText((e.target as HTMLInputElement).value)}
              />
            </div>
          </Show>
          <ul class="hf-multiselect__items">
            <Show
              when={filteredOptions().length > 0}
              fallback={
                <li class="hf-multiselect__empty">
                  {props.emptyFilterMessage || "No results found"}
                </li>
              }
            >
              <For each={filteredOptions()}>
                {(option) => {
                  const optVal = () => getOptionValue(option);
                  const optLabel = () => getOptionLabel(option);
                  const checked = () => isSelected(optVal());
                  return (
                    <li
                      role="option"
                      tabIndex={0}
                      aria-selected={checked()}
                      class={`hf-multiselect__item ${checked() ? "hf-multiselect__item--selected" : ""}`.trim()}
                      onClick={() => toggleItem(optVal())}
                    >
                      <input
                        type="checkbox"
                        checked={checked()}
                        readOnly
                        tabIndex={-1}
                        class="hf-multiselect__checkbox"
                      />
                      <span>{optLabel()}</span>
                    </li>
                  );
                }}
              </For>
            </Show>
          </ul>
        </div>
      </Show>
    </div>
  );
}

export const RkMultiSelect = MultiSelect;
export default MultiSelect;
