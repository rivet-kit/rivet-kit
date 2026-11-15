<script lang="ts">
  import type { BaseSkeletonProps } from "@rivet-kit/core";

  interface Props extends BaseSkeletonProps {
    class?: string;
    [key: string]: unknown;
  }

  let {
    shape = "rectangle",
    size,
    width,
    height,
    borderRadius,
    class: className = "",
    ...restProps
  }: Props = $props();

  const isCircle = $derived(shape === "circle");
  const w = $derived(size ?? width ?? "100%");
  const h = $derived(size ?? height ?? (isCircle ? "100%" : "1.2rem"));
</script>

<div
  class={`hf-skeleton rk-skeleton ${isCircle ? "hf-skeleton--circle" : ""} ${className}`.trim()}
  style={`width: ${w}; height: ${h}; ${borderRadius ? `border-radius: ${borderRadius}` : ""}`}
  {...restProps}
></div>
