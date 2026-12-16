<script lang="ts">
  /**
   * Single-value or dual-thumb range slider input with accessible ARIA labels and value text.
   */
  import type { BaseSliderProps } from "@rivet-kit/core";

  interface Props extends BaseSliderProps {
    value?: number | [number, number];
    onchange?: (value: number | [number, number]) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable<number | [number, number]>(0),
    min = 0,
    max = 100,
    step = 1,
    range = false,
    disabled = false,
    ariaLabel,
    ariaValueText,
    minAriaLabel = "Minimum",
    maxAriaLabel = "Maximum",
    minAriaValueText,
    maxAriaValueText,
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();

  const rangeTuple = $derived<[number, number]>(
    Array.isArray(value) ? value : [min, max],
  );
  const loPct = $derived(
    max > min ? Math.max(0, Math.min(100, ((rangeTuple[0] - min) / (max - min)) * 100)) : 0,
  );
  const hiPct = $derived(
    max > min ? Math.max(0, Math.min(100, ((rangeTuple[1] - min) / (max - min)) * 100)) : 100,
  );

  function handleSingleChange(e: Event) {
    const next = Number((e.target as HTMLInputElement).value);
    value = next;
    onchange?.(next);
  }

  function handleRangeMin(e: Event) {
    const [, hi] = rangeTuple;
    const next = Math.min(Number((e.target as HTMLInputElement).value), hi);
    value = [next, hi];
    onchange?.([next, hi]);
  }

  function handleRangeMax(e: Event) {
    const [lo] = rangeTuple;
    const next = Math.max(Number((e.target as HTMLInputElement).value), lo);
    value = [lo, next];
    onchange?.([lo, next]);
  }
</script>

{#if range}
  <div
    class={`hf-slider-container rk-slider-container ${className}`.trim()}
    style={`--hf-slider-lo: ${loPct}%; --hf-slider-hi: ${hiPct}%;`}
    {...restProps}
  >
    <div class="hf-slider__track rk-slider__track" aria-hidden="true">
      <div class="hf-slider__range rk-slider__range"></div>
    </div>
    <input
      type="range"
      aria-label={minAriaLabel}
      aria-valuetext={minAriaValueText}
      value={rangeTuple[0]}
      {min}
      {max}
      {step}
      {disabled}
      oninput={handleRangeMin}
      onchange={handleRangeMin}
      class="hf-slider rk-slider hf-slider--range-lo rk-slider--range-lo"
    />
    <input
      type="range"
      aria-label={maxAriaLabel}
      aria-valuetext={maxAriaValueText}
      value={rangeTuple[1]}
      {min}
      {max}
      {step}
      {disabled}
      oninput={handleRangeMax}
      onchange={handleRangeMax}
      class="hf-slider rk-slider hf-slider--range-hi rk-slider--range-hi"
    />
  </div>
{:else}
  <input
    type="range"
    aria-label={ariaLabel}
    aria-valuetext={ariaValueText}
    value={typeof value === "number" ? value : min}
    {min}
    {max}
    {step}
    {disabled}
    oninput={handleSingleChange}
    onchange={handleSingleChange}
    class={`hf-slider rk-slider ${className}`.trim()}
    {...restProps}
  />
{/if}
