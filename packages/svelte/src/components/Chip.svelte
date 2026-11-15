<script lang="ts">
  import type { BaseChipProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends BaseChipProps {
    onremove?: (e: MouseEvent) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    label = "",
    icon,
    image,
    removable = false,
    onremove,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();
</script>

<div
  class={`hf-chip rk-chip ${removable ? "hf-chip--removable" : ""} ${className}`.trim()}
  {...restProps}
>
  {#if image}
    <img src={image} class="hf-chip__image" alt="" />
  {:else if icon}
    <span class="hf-chip__icon" aria-hidden="true">
      <HfIcon name={icon} size={14} />
    </span>
  {/if}
  <span class="hf-chip__label">
    {#if children}
      {@render children()}
    {:else}
      {label}
    {/if}
  </span>
  {#if removable}
    <button
      type="button"
      aria-label="Remove"
      class="hf-chip__remove"
      onclick={(e) => onremove?.(e)}
    >
      ×
    </button>
  {/if}
</div>
