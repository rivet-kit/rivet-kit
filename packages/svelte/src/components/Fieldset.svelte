<script lang="ts">
  import type { BaseFieldsetProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseFieldsetProps<string> {
    ontoggle?: (collapsed: boolean) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    legend,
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

<fieldset
  class={`hf-fieldset rk-fieldset ${toggleable ? "hf-fieldset--toggleable" : ""} ${className}`.trim()}
  {...restProps}
>
  {#if legend}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <legend class="hf-fieldset__legend" onclick={handleToggle}>
      {legend}
      {#if toggleable}
        <span class="hf-fieldset__toggle">{collapsed ? "▼" : "▲"}</span>
      {/if}
    </legend>
  {/if}
  {#if !collapsed}
    <div class="hf-fieldset__content">
      {#if children}
        {@render children()}
      {/if}
    </div>
  {/if}
</fieldset>
