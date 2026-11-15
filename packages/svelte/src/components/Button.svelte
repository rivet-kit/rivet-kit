<script lang="ts">
  import type { BaseButtonProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";

  const SEVERITIES = new Set([
    "primary",
    "secondary",
    "success",
    "info",
    "warn",
    "warning",
    "danger",
    "contrast",
  ]);
  const VARIANTS = new Set(["solid", "outlined", "ghost", "link"]);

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
    rounded = false,
    text = false,
    type = "button",
    onclick,
    children,
    class: className = "",
    ...restProps
  }: Props = $props();

  const resolvedSeverity = $derived.by(() => {
    if (variant && SEVERITIES.has(variant)) {
      return variant === "warning" ? "warn" : variant;
    }
    if (severity) {
      return severity === "warning" ? "warn" : severity;
    }
    return "primary";
  });

  const resolvedVariant = $derived(
    variant && VARIANTS.has(variant) ? variant : "solid"
  );

  const resolvedSize = $derived.by(() => {
    const normalized = (size || "md").toLowerCase();
    if (normalized === "small") return "sm";
    if (normalized === "large") return "lg";
    return normalized;
  });

  const isIconOnly = $derived(Boolean(icon && !label && !children));

  const classes = $derived(
    [
      "hf-btn",
      `hf-btn--${resolvedVariant}`,
      `hf-btn--${resolvedSeverity}`,
      `hf-btn--${resolvedSize}`,
      rounded ? "hf-btn--rounded" : "",
      text ? "hf-btn--text" : "",
      isIconOnly ? "hf-btn--icon-only" : "",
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
      <HfIcon name="progressSpinner" size={resolvedSize === "sm" ? 14 : resolvedSize === "lg" ? 20 : 16} />
    </span>
  {:else if icon}
    <span class="hf-btn__icon" aria-hidden="true">
      <HfIcon name={icon} size={resolvedSize === "sm" ? 14 : resolvedSize === "lg" ? 20 : 16} />
    </span>
  {/if}
  {#if label}
    <span class="hf-btn__label">{label}</span>
  {/if}
  {#if children}
    {@render children()}
  {/if}
</button>
