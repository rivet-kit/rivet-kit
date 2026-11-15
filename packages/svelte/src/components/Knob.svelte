<script lang="ts">
  import type { BaseKnobProps } from "@rivet-kit/core";

  interface Props extends BaseKnobProps {
    value?: number;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = 0,
    min = 0,
    max = 100,
    size = 100,
    strokeWidth = 14,
    valueColor = "var(--color-primary, #3a9153)",
    rangeColor = "rgba(23, 49, 36, 0.12)",
    class: className = "",
    ...restProps
  }: Props = $props();

  const radius = $derived((size - strokeWidth) / 2);
  const circumference = $derived(2 * Math.PI * radius);
  const percentage = $derived(Math.min(Math.max((value - min) / (max - min || 1), 0), 1));
  const strokeDashoffset = $derived(circumference - percentage * circumference);
</script>

<div
  class={`hf-knob rk-knob ${className}`.trim()}
  style={`width: ${size}px; height: ${size}px`}
  {...restProps}
>
  <svg width={size} height={size} class="hf-knob__svg">
    <circle
      cx={size / 2}
      cy={size / 2}
      r={radius}
      class="hf-knob__track"
      stroke={rangeColor}
      stroke-width={strokeWidth}
      fill="none"
    />
    <circle
      cx={size / 2}
      cy={size / 2}
      r={radius}
      class="hf-knob__progress"
      stroke={valueColor}
      stroke-width={strokeWidth}
      stroke-dasharray={circumference}
      stroke-dashoffset={strokeDashoffset}
      stroke-linecap="round"
      fill="none"
    />
  </svg>
  <span class="hf-knob__value">{value}</span>
</div>
