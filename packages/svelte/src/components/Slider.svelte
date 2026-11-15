<script lang="ts">
  import type { BaseSliderProps } from "@rivet-kit/core";

  interface Props extends BaseSliderProps {
    value?: number;
    onchange?: (value: number) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable(0),
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();

  function handleChange(e: Event) {
    const next = Number((e.target as HTMLInputElement).value);
    value = next;
    onchange?.(next);
  }
</script>

<input
  type="range"
  aria-valuenow={value}
  aria-valuemin={min}
  aria-valuemax={max}
  bind:value
  {min}
  {max}
  {step}
  {disabled}
  oninput={handleChange}
  onchange={handleChange}
  class={`hf-slider rk-slider ${className}`.trim()}
  {...restProps}
/>
