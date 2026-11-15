<script lang="ts">
  import { getContext, type Snippet } from "svelte";
  import { ACCORDION_PANEL_CTX, type AccordionPanelContext } from "./Accordion.svelte";

  interface Props {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { class: className = "", children, ...restProps }: Props = $props();

  const panel = getContext<AccordionPanelContext | undefined>(ACCORDION_PANEL_CTX);
</script>

{#if !panel || panel.isOpen()}
  <div
    role="region"
    id={panel ? `accordion-content-${panel.getValue()}` : undefined}
    aria-labelledby={panel ? `accordion-header-${panel.getValue()}` : undefined}
    class={`hf-accordion-content ${className}`.trim()}
    {...restProps}
  >
    {#if children}
      {@render children()}
    {/if}
  </div>
{/if}
