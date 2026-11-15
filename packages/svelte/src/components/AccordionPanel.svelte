<script lang="ts">
  import type { BaseAccordionPanelProps } from "@rivet-kit/core";
  import { getContext, setContext, type Snippet } from "svelte";
  import {
    ACCORDION_CTX,
    ACCORDION_PANEL_CTX,
    type AccordionContext,
    type AccordionPanelContext,
  } from "./Accordion.svelte";

  interface Props extends BaseAccordionPanelProps {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { value, class: className = "", children, ...restProps }: Props = $props();

  const accordion = getContext<AccordionContext | undefined>(ACCORDION_CTX);
  const open = $derived(accordion ? accordion.isOpen(value) : false);

  setContext<AccordionPanelContext>(ACCORDION_PANEL_CTX, {
    getValue: () => value,
    isOpen: () => open,
  });
</script>

<div
  class={`hf-accordion-panel hf-accordion-item ${open ? "hf-accordion-panel--open hf-accordion-item--expanded" : ""} ${className}`.trim()}
  data-state={open ? "open" : "closed"}
  {...restProps}
>
  {#if children}
    {@render children()}
  {/if}
</div>
