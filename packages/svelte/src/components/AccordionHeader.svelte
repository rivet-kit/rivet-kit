<script lang="ts">
  import { getContext, type Snippet } from "svelte";
  import {
    ACCORDION_CTX,
    ACCORDION_PANEL_CTX,
    type AccordionContext,
    type AccordionPanelContext,
  } from "./Accordion.svelte";

  interface Props {
    disabled?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { disabled = false, class: className = "", children, ...restProps }: Props = $props();

  const accordion = getContext<AccordionContext | undefined>(ACCORDION_CTX);
  const panel = getContext<AccordionPanelContext | undefined>(ACCORDION_PANEL_CTX);
</script>

<button
  type="button"
  {disabled}
  id={panel ? `accordion-header-${panel.getValue()}` : undefined}
  aria-expanded={panel ? panel.isOpen() : false}
  aria-controls={panel ? `accordion-content-${panel.getValue()}` : undefined}
  class={`hf-accordion-header hf-accordion-trigger ${className}`.trim()}
  onclick={() => !disabled && accordion && panel && accordion.toggle(panel.getValue())}
  {...restProps}
>
  <span>
    {#if children}
      {@render children()}
    {/if}
  </span>
  <span class="hf-accordion-chevron" aria-hidden="true">▼</span>
</button>
