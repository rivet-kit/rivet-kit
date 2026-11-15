<script lang="ts">
  import type { BasePanelProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BasePanelProps<string> {
    ontoggle?: (collapsed: boolean) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    header,
    toggleable = false,
    collapsed = $bindable(false),
    ontoggle,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();

  function handleToggle() {
    if (!toggleable) return;
    collapsed = !collapsed;
    ontoggle?.(collapsed);
  }
</script>

<div
  class={`hf-panel rk-panel ${toggleable ? "hf-panel--toggleable" : ""} ${className}`.trim()}
  {...restProps}
>
  {#if header}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="hf-panel__header" onclick={handleToggle}>
      <div>{header}</div>
      {#if toggleable}
        <span class="hf-panel__toggle">{collapsed ? "▼" : "▲"}</span>
      {/if}
    </div>
  {/if}
  {#if !collapsed}
    <div class="hf-panel__content">
      {#if children}
        {@render children()}
      {/if}
    </div>
  {/if}
</div>
