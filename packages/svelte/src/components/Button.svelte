<script lang="ts">
  import type { BaseButtonProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends Partial<BaseButtonProps> {
    label?: string;
    icon?: string;
    type?: "button" | "submit" | "reset";
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }

  let {
    label,
    icon,
    severity = "primary",
    variant,
    size = "md",
    loading = false,
    disabled = false,
    type = "button",
    onclick,
    children,
    class: className = "",
    ...restProps
  }: Props = $props();

  const visualStyle = $derived(variant || severity || "primary");

  const classes = $derived(
    [
      "hf-btn",
      visualStyle !== "primary" ? `hf-btn--${visualStyle}` : "",
      size ? `hf-btn--${size}` : "",
      loading ? "hf-btn--loading" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ")
  );
  function handleClick(e: MouseEvent) {
    if (disabled || loading) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onclick?.(e);
  }
</script>

<button
  {type}
  class={classes}
  disabled={disabled || loading}
  aria-busy={loading ? "true" : undefined}
  onclick={handleClick}
  {...restProps}
>
  {#if loading}
    <span class="hf-btn__spinner" aria-hidden="true">
      <HfIcon name="progressSpinner" size={size === "sm" ? 14 : size === "lg" ? 20 : 16} />
    </span>
  {:else if icon}
    <span class="hf-btn__icon" aria-hidden="true">
      <HfIcon name={icon} size={size === "sm" ? 14 : size === "lg" ? 20 : 16} />
    </span>
  {/if}
  {#if label}
    <span class="hf-btn__label">{label}</span>
  {/if}
  {#if children}
    {@render children()}
  {/if}
</button>
