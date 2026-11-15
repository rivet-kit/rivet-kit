<script lang="ts">
  import type { BaseMultiSelectProps } from "@rivet-kit/core";

  interface Props extends BaseMultiSelectProps<unknown> {
    value?: (string | number)[];
    onchange?: (value: (string | number)[]) => void;
    emptyFilterMessage?: string;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable([]),
    options = [],
    optionLabel = "label",
    optionValue = "value",
    placeholder = "Select items",
    disabled = false,
    filter = false,
    filterPlaceholder = "Search...",
    emptyFilterMessage = "No results found",
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();

  let isOpen = $state(false);
  let filterText = $state("");

  function getOptionLabel(opt: unknown): string {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return String(rec[optionLabel] ?? rec.label ?? rec.value ?? "");
    }
    return String(opt ?? "");
  }

  function getOptionValue(opt: unknown): string | number {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return (rec[optionValue] ?? rec.value ?? rec.label ?? "") as string | number;
    }
    return (opt ?? "") as string | number;
  }

  function toggleItem(val: string | number) {
    if (disabled) return;
    const current = Array.isArray(value) ? [...value] : [];
    const idx = current.indexOf(val);
    if (idx > -1) current.splice(idx, 1);
    else current.push(val);
    value = current;
    onchange?.(current);
  }

  const filteredOptions = $derived.by(() => {
    if (!filter || !filterText.trim()) return options;
    const q = filterText.toLowerCase();
    return options.filter((o) => getOptionLabel(o).toLowerCase().includes(q));
  });

  const summaryLabel = $derived.by(() => {
    if (!Array.isArray(value) || value.length === 0) return placeholder;
    return value
      .map((v) => {
        const matched = options.find((o) => getOptionValue(o) === v);
        return matched ? getOptionLabel(matched) : String(v);
      })
      .join(", ");
  });
</script>

<div class={`hf-multiselect rk-multiselect ${className}`.trim()} {...restProps}>
  <div
    role="combobox"
    tabindex={disabled ? -1 : 0}
    aria-expanded={isOpen}
    aria-controls="multiselect-listbox"
    aria-haspopup="listbox"
    aria-disabled={disabled || undefined}
    class="hf-multiselect__trigger"
    onclick={() => !disabled && (isOpen = !isOpen)}
    onkeydown={(e) => {
      if (!disabled && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        isOpen = !isOpen;
      }
    }}
  >
    <span class="hf-multiselect__label">{summaryLabel}</span>
    <span class="hf-multiselect__icon">▼</span>
  </div>

  {#if isOpen}
    <div role="listbox" aria-multiselectable="true" class="hf-multiselect__panel">
      {#if filter}
        <div class="hf-multiselect__filter-container">
          <input
            type="text"
            role="searchbox"
            class="hf-multiselect__filter"
            placeholder={filterPlaceholder}
            bind:value={filterText}
          />
        </div>
      {/if}
      <ul class="hf-multiselect__items">
        {#if filteredOptions.length === 0}
          <li class="hf-multiselect__empty">{emptyFilterMessage}</li>
        {:else}
          {#each filteredOptions as option, idx (idx)}
            {@const optVal = getOptionValue(option)}
            {@const optLabel = getOptionLabel(option)}
            {@const checked = Array.isArray(value) && value.includes(optVal)}
            <li
              role="option"
              tabindex="0"
              aria-selected={checked}
              class={`hf-multiselect__item ${checked ? "hf-multiselect__item--selected" : ""}`.trim()}
              onclick={() => toggleItem(optVal)}
              onkeydown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleItem(optVal);
                }
              }}
            >
              <input
                type="checkbox"
                {checked}
                readonly
                tabindex="-1"
                class="hf-multiselect__checkbox"
              />
              <span>{optLabel}</span>
            </li>
          {/each}
        {/if}
      </ul>
    </div>
  {/if}
</div>
