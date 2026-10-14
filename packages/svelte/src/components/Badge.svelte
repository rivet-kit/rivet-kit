<script lang="ts">
  import type { BaseBadgeProps } from "@rivet-kit/core";

  export let value: string | number | undefined = undefined;
  export let severity: BaseBadgeProps["severity"] = "primary";
  export let size: BaseBadgeProps["size"] = undefined;
  let className: string = "";
  export { className as class };

  $: classes = [
    "hf-badge",
    severity !== "primary" ? `hf-badge--${severity}` : "",
    size ? `hf-badge--${size}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
</script>

<span class={classes} {...$$restProps}>
  {#if value !== undefined}
    {value}
  {/if}
  <slot />
</span>
