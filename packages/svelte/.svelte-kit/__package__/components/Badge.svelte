<script lang="ts">
  import type { BaseBadgeProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props {
    value?: string | number;
    severity?: BaseBadgeProps["severity"];
    size?: BaseBadgeProps["size"];
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    value,
    severity = "primary",
    size,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();

  const classes = $derived(
    [
      "hf-badge",
      severity !== "primary" ? `hf-badge--${severity}` : "",
      size ? `hf-badge--${size}` : "",
      className,
    ]
      .filter(Boolean)
      .join(" ")
  );
</script>

<span class={classes} {...restProps}>
  {#if value !== undefined}
    {value}
  {/if}
  {#if children}
    {@render children()}
  {/if}
</span>
