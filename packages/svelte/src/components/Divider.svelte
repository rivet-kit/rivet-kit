<script lang="ts">
  import type { BaseDividerProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseDividerProps {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    layout = "horizontal",
    type = "solid",
    align = "left",
    class: className = "",
    children,
    ...restProps
  }: Props = $props();

  const classes = $derived(
    [
      "hf-divider rk-divider",
      `hf-divider--${layout}`,
      `hf-divider--${type}`,
      `hf-divider--align-${align}`,
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<div class={classes} role="separator" {...restProps}>
  {#if children}
    <div class="hf-divider__content">
      {@render children()}
    </div>
  {/if}
</div>
