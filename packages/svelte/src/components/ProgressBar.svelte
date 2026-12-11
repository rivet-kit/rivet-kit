<script lang="ts">
  import type { BaseProgressBarProps } from "@rivet-kit/core";

  interface Props extends BaseProgressBarProps {
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = 0,
    showValue = false,
    mode = "determinate",
    class: className = "",
    ...restProps
  }: Props = $props();

  const clamped = $derived(Math.min(Math.max(value, 0), 100));
  const modeClass = $derived(mode === "indeterminate" ? "hf-progressbar--indeterminate" : "");
</script>

<div
  class={`hf-progressbar rk-progressbar ${modeClass} ${className}`.trim()}
  role="progressbar"
  aria-label="Progress"
  aria-valuemin={0}
  aria-valuemax={100}
  aria-valuenow={mode === "determinate" ? value : undefined}
  {...restProps}
>
  <div
    class="hf-progressbar__value"
    style={mode === "determinate" ? `width: ${clamped}%` : undefined}
  ></div>
  {#if showValue && mode === "determinate"}
    <span class="hf-progressbar__label">{value}%</span>
  {/if}
</div>
