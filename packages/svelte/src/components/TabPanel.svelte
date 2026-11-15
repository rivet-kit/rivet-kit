<script lang="ts">
  import type { BaseTabPanelProps } from "@rivet-kit/core";
  import { getContext, type Snippet } from "svelte";
  import { TABS_CTX, type TabsContext } from "./Tabs.svelte";

  interface Props extends BaseTabPanelProps {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { value, class: className = "", children, ...restProps }: Props = $props();

  const ctx = getContext<TabsContext | undefined>(TABS_CTX);
  const isActive = $derived(ctx ? ctx.getActiveTab() === value : true);
</script>

{#if isActive}
  <div
    role="tabpanel"
    id={`tabpanel-${value}`}
    aria-labelledby={`tab-${value}`}
    tabindex="0"
    class={`hf-tabs__panel rk-tabpanel ${className}`.trim()}
    {...restProps}
  >
    {#if children}
      {@render children()}
    {/if}
  </div>
{/if}
