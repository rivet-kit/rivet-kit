<script lang="ts">
  import type { BaseTabProps } from "@rivet-kit/core";
  import { getContext, type Snippet } from "svelte";
  import { TABS_CTX, type TabsContext } from "./Tabs.svelte";

  interface Props extends BaseTabProps {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { value, disabled = false, class: className = "", children, ...restProps }: Props = $props();

  const ctx = getContext<TabsContext | undefined>(TABS_CTX);
  const isActive = $derived(ctx ? ctx.getActiveTab() === value : false);
</script>

<button
  type="button"
  role="tab"
  id={`tab-${value}`}
  aria-controls={`tabpanel-${value}`}
  aria-selected={isActive}
  tabindex={isActive ? 0 : -1}
  {disabled}
  class={`hf-tabs__tab rk-tab ${isActive ? "hf-tabs__tab--active" : ""} ${disabled ? "hf-tabs__tab--disabled" : ""} ${className}`.trim()}
  onclick={() => !disabled && ctx?.selectTab(value)}
  {...restProps}
>
  {#if children}
    {@render children()}
  {/if}
</button>
