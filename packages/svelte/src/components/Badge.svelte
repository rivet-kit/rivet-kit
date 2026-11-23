<script lang="ts">
  import type { BaseBadgeProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseBadgeProps {
    class?: string;
    className?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    value,
    severity = "primary",
    size,
    dot = false,
    pill = false,
    class: classProp = "",
    className = "",
    children,
    ...restProps
  }: Props = $props();

  const classes = $derived(
    [
      "hf-badge",
      "rk-badge",
      severity ? `hf-badge--${severity}` : "",
      size ? `hf-badge--${size}` : "",
      dot ? "hf-badge--dot" : "",
      pill ? "hf-badge--pill" : "",
      classProp,
      className,
    ]
      .filter(Boolean)
      .join(" ")
  );
</script>

<span class={classes} {...restProps}>
  {#if !dot && value !== undefined}
    {value}
  {/if}
  {#if !dot && children}
    {@render children()}
  {/if}
</span>
