<script lang="ts">
  import { applyFloatingPosition, restoreFocus, type BaseMultiSelectProps } from "@rivet-kit/core";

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
    maxSelectedLabels = 3,
    selectedItemsLabel,
    display = "comma",
    showClear = false,
    teleport = true,
    invalid = false,
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();

  let isOpen = $state(false);
  let filterText = $state("");
  let activeIndex = $state(-1);
  let rootEl: HTMLElement | null = $state(null);
  let triggerEl: HTMLElement | null = $state(null);
  let panelEl: HTMLElement | null = $state(null);

  const uid = $props.id();
  const listboxId = `rivet-ms-${uid}`;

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

  function getLabelForValue(val: string | number): string {
    const matched = options.find((o) => getOptionValue(o) === val);
    return matched !== undefined ? getOptionLabel(matched) : String(val);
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

  function removeItem(val: string | number) {
    if (disabled) return;
    const next = (Array.isArray(value) ? value : []).filter((v) => v !== val);
    value = next;
    onchange?.(next);
  }

  function clearSelection() {
    if (disabled) return;
    value = [];
    onchange?.([]);
  }

  const filteredOptions = $derived.by(() => {
    if (!filter || !filterText.trim()) return options;
    const q = filterText.toLowerCase();
    return options.filter((o) => getOptionLabel(o).toLowerCase().includes(q));
  });

  const summaryLabel = $derived.by(() => {
    if (!Array.isArray(value) || value.length === 0) return placeholder;
    if (value.length <= maxSelectedLabels) {
      return value.map(getLabelForValue).join(", ");
    }
    return selectedItemsLabel
      ? selectedItemsLabel.replace("{0}", String(value.length))
      : `${value.length} items selected`;
  });

  const activeDescendant = $derived(
    isOpen && activeIndex >= 0 && activeIndex < filteredOptions.length
      ? `${listboxId}-opt-${activeIndex}`
      : undefined,
  );

  function portal(node: HTMLElement, enabled: boolean) {
    if (enabled && typeof document !== "undefined") {
      document.body.appendChild(node);
    }
    return {
      destroy() {
        node.remove();
      },
    };
  }

  function repositionPanel() {
    if (!teleport || !isOpen || !triggerEl || !panelEl) return;
    applyFloatingPosition(triggerEl, panelEl, { matchWidth: true, offset: 4 });
  }

  function openPanel(initialIdx = 0) {
    if (disabled) return;
    isOpen = true;
    activeIndex = filteredOptions.length > 0 ? Math.min(initialIdx, filteredOptions.length - 1) : -1;
  }

  function closePanel(returnFocus = false) {
    if (!isOpen) return;
    isOpen = false;
    activeIndex = -1;
    filterText = "";
    if (returnFocus && triggerEl) {
      restoreFocus(triggerEl);
    }
  }

  function moveActive(delta: number) {
    const len = filteredOptions.length;
    if (len === 0) return;
    activeIndex = activeIndex < 0 ? (delta > 0 ? 0 : len - 1) : (activeIndex + delta + len) % len;
  }

  function handleKeydown(e: KeyboardEvent, inFilter = false) {
    if (disabled) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) openPanel(0);
      else moveActive(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen) openPanel(Math.max(0, filteredOptions.length - 1));
      else moveActive(-1);
    } else if (e.key === "Home" && isOpen && !inFilter && filteredOptions.length > 0) {
      e.preventDefault();
      activeIndex = 0;
    } else if (e.key === "End" && isOpen && !inFilter && filteredOptions.length > 0) {
      e.preventDefault();
      activeIndex = filteredOptions.length - 1;
    } else if (e.key === "Enter" || (!inFilter && e.key === " ")) {
      e.preventDefault();
      if (!isOpen) openPanel(0);
      else if (activeIndex >= 0 && activeIndex < filteredOptions.length) {
        toggleItem(getOptionValue(filteredOptions[activeIndex]));
      }
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault();
      e.stopPropagation();
      closePanel(true);
    } else if (e.key === "Tab" && isOpen) {
      closePanel(false);
    }
  }

  $effect(() => {
    if (!isOpen || typeof document === "undefined") return;
    queueMicrotask(() => repositionPanel());

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (rootEl?.contains(target) || panelEl?.contains(target)) return;
      closePanel(false);
    };

    document.addEventListener("click", onDocClick);
    if (teleport && typeof window !== "undefined") {
      window.addEventListener("scroll", repositionPanel, true);
      window.addEventListener("resize", repositionPanel);
    }
    return () => {
      document.removeEventListener("click", onDocClick);
      if (teleport && typeof window !== "undefined") {
        window.removeEventListener("scroll", repositionPanel, true);
        window.removeEventListener("resize", repositionPanel);
      }
    };
  });
</script>

<div bind:this={rootEl} class={`hf-multiselect rk-multiselect ${className}`.trim()} {...restProps}>
  <div
    bind:this={triggerEl}
    role="combobox"
    tabindex={disabled ? -1 : 0}
    aria-expanded={isOpen}
    aria-controls={listboxId}
    aria-activedescendant={activeDescendant}
    aria-haspopup="listbox"
    aria-disabled={disabled || undefined}
    aria-invalid={invalid || undefined}
    class="hf-multiselect__trigger"
    onclick={() => !disabled && (isOpen ? closePanel(false) : openPanel(0))}
    onkeydown={(e) => handleKeydown(e, false)}
  >
    {#if display === "chip" && Array.isArray(value) && value.length > 0}
      <div class="hf-multiselect__chips">
        {#each value as v, i (`${String(v)}-${i}`)}
          <span class="hf-chip hf-chip--removable">
            <span class="hf-chip__label">{getLabelForValue(v)}</span>
            {#if !disabled}
              <button
                type="button"
                class="hf-chip__remove"
                aria-label={`Remove ${getLabelForValue(v)}`}
                onclick={(e) => {
                  e.stopPropagation();
                  removeItem(v);
                }}
              >
                ×
              </button>
            {/if}
          </span>
        {/each}
      </div>
    {:else}
      <span class="hf-multiselect__label">{summaryLabel}</span>
    {/if}

    <span class="hf-multiselect__actions rk-multiselect__actions">
      {#if showClear && Array.isArray(value) && value.length > 0 && !disabled}
        <button
          type="button"
          class="hf-multiselect__clear rk-multiselect__clear"
          aria-label="Clear selection"
          onclick={(e) => {
            e.stopPropagation();
            clearSelection();
          }}
        >
          ×
        </button>
      {/if}
      <span class="hf-multiselect__icon" aria-hidden="true">▼</span>
    </span>
  </div>

  {#if isOpen}
    <div
      bind:this={panelEl}
      role="dialog"
      aria-label={placeholder}
      tabindex="-1"
      use:portal={teleport}
      class={`hf-multiselect__panel rk-multiselect__panel ${teleport ? "hf-multiselect__panel--portal rk-multiselect__panel--portal" : ""}`.trim()}
      onclick={(e) => e.stopPropagation()}
      onkeydown={(e) => handleKeydown(e, false)}
    >
      {#if filter}
        <div class="hf-multiselect__filter-container">
          <input
            type="text"
            role="searchbox"
            aria-label={filterPlaceholder}
            class="hf-multiselect__filter"
            placeholder={filterPlaceholder}
            bind:value={filterText}
            onclick={(e) => e.stopPropagation()}
            onkeydown={(e) => {
              e.stopPropagation();
              handleKeydown(e, true);
            }}
          />
        </div>
      {/if}
      <ul id={listboxId} role="listbox" aria-multiselectable="true" class="hf-multiselect__items">
        {#if filteredOptions.length === 0}
          <li role="presentation" class="hf-multiselect__empty">{emptyFilterMessage}</li>
        {:else}
          {#each filteredOptions as option, idx (idx)}
            {@const optVal = getOptionValue(option)}
            {@const optLabel = getOptionLabel(option)}
            {@const checked = Array.isArray(value) && value.includes(optVal)}
            <li
              id={`${listboxId}-opt-${idx}`}
              role="option"
              tabindex="-1"
              aria-selected={checked}
              class={`hf-multiselect__item ${checked ? "hf-multiselect__item--selected" : ""} ${activeIndex === idx ? "hf-multiselect__item--focused rk-multiselect__item--focused" : ""}`.trim()}
              onmouseenter={() => (activeIndex = idx)}
              onclick={() => toggleItem(optVal)}
              onkeydown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleItem(optVal);
                }
              }}
            >
              <span class="hf-multiselect__checkbox" aria-hidden="true">{checked ? "✓" : ""}</span>
              <span>{optLabel}</span>
            </li>
          {/each}
        {/if}
      </ul>
    </div>
  {/if}
</div>
