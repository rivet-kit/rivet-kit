<script lang="ts">
  import type { BaseAvatarProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseAvatarProps {
    class?: string;
    id?: string;
    children?: Snippet;
  }

  let {
    label,
    icon: _icon,
    image,
    size = "normal",
    shape = "circle",
    class: className = "",
    id,
    children,
    ...restProps
  }: Props = $props();

  const sizeClass = $derived(size ? `hf-avatar--${size}` : "");
  const shapeClass = $derived(shape ? `hf-avatar--${shape}` : "");
</script>

<div
  {id}
  class={`hf-avatar ${sizeClass} ${shapeClass} ${className}`.trim()}
  {...restProps}
>
  {#if image}
    <img src={image} alt={label || "Avatar"} class="hf-avatar__image" />
  {:else if label}
    <span class="hf-avatar__fallback">{label}</span>
  {:else if children}
    {@render children()}
  {/if}
</div>
