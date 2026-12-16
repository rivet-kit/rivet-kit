<script lang="ts" module>
  /**
   * Collapsible accordion container supporting single or multiple expanded panels via items prop or compound sub-components.
   */
  import type { AccordionValue } from "@rivet-kit/core";

  export const ACCORDION_CTX = Symbol("hf-accordion");
  export const ACCORDION_PANEL_CTX = Symbol("hf-accordion-panel");

  export interface AccordionContext {
    isOpen: (val: AccordionValue) => boolean;
    toggle: (val: AccordionValue) => void;
  }

  export interface AccordionPanelContext {
    getValue: () => AccordionValue;
    isOpen: () => boolean;
  }

  export interface AccordionItem {
    value: AccordionValue;
    header: string;
    content?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { BaseAccordionProps } from "@rivet-kit/core";
  import { setContext, type Snippet } from "svelte";

  interface Props extends BaseAccordionProps {
    items?: AccordionItem[];
    onvaluechange?: (value: AccordionValue | AccordionValue[]) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    value = $bindable(),
    multiple = false,
    items = [],
    onvaluechange,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();

  let internalValue = $state<AccordionValue[]>([]);

  function getActiveValues(): AccordionValue[] {
    if (Array.isArray(value)) return value;
    if (value !== undefined) return [value];
    return internalValue;
  }

  function isOpen(val: AccordionValue): boolean {
    return getActiveValues().includes(val);
  }

  function toggle(val: AccordionValue) {
    const current = getActiveValues();
    let next: AccordionValue[];
    if (multiple) {
      next = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
    } else {
      next = current.includes(val) ? [] : [val];
    }
    internalValue = next;
    const nextOut = multiple ? next : (next[0] ?? "");
    value = nextOut;
    onvaluechange?.(nextOut);
  }

  setContext<AccordionContext>(ACCORDION_CTX, { isOpen, toggle });
</script>

<div class={`hf-accordion rk-accordion ${className}`.trim()} {...restProps}>
  {#if items && items.length > 0}
    {#each items as item (item.value)}
      {@const open = isOpen(item.value)}
      <div
        class={`hf-accordion-panel hf-accordion-item ${open ? "hf-accordion-panel--open hf-accordion-item--expanded" : ""}`.trim()}
        data-state={open ? "open" : "closed"}
      >
        <button
          type="button"
          disabled={item.disabled}
          id={`accordion-header-${item.value}`}
          aria-expanded={open}
          aria-controls={`accordion-content-${item.value}`}
          class="hf-accordion-header hf-accordion-trigger"
          onclick={() => !item.disabled && toggle(item.value)}
        >
          <span>{item.header}</span>
          <span class="hf-accordion-chevron" aria-hidden="true">▼</span>
        </button>
        {#if open}
          <div
            role="region"
            id={`accordion-content-${item.value}`}
            aria-labelledby={`accordion-header-${item.value}`}
            class="hf-accordion-content"
          >
            {item.content ?? ""}
          </div>
        {/if}
      </div>
    {/each}
  {/if}
  {#if children}
    {@render children()}
  {/if}
</div>
