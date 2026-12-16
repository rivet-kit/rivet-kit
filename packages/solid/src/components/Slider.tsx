import type { BaseSliderProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { Show } from "solid-js";

export interface SliderProps extends BaseSliderProps {
  id?: string;
  name?: string;
  value?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  class?: string;
  className?: string;
}

/**
 * Single-value or dual-thumb range slider input with accessible ARIA labels and value text.
 */
export const Slider: Component<SliderProps> = (props) => {
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 100;
  const step = () => props.step ?? 1;
  const singleVal = () => (typeof props.value === "number" ? props.value : min());
  const rangeVal = (): [number, number] =>
    Array.isArray(props.value) ? props.value : [min(), max()];

  const loPct = () => {
    const span = max() - min();
    return span > 0 ? Math.max(0, Math.min(100, ((rangeVal()[0] - min()) / span) * 100)) : 0;
  };
  const hiPct = () => {
    const span = max() - min();
    return span > 0 ? Math.max(0, Math.min(100, ((rangeVal()[1] - min()) / span) * 100)) : 100;
  };

  return (
    <Show
      when={props.range}
      fallback={
        <input
          id={props.id}
          name={props.name}
          type="range"
          aria-label={props.ariaLabel}
          aria-valuetext={props.ariaValueText}
          value={singleVal()}
          min={min()}
          max={max()}
          step={step()}
          disabled={props.disabled}
          onInput={(e) => props.onChange?.(Number((e.target as HTMLInputElement).value))}
          onChange={(e) => props.onChange?.(Number((e.target as HTMLInputElement).value))}
          class={`hf-slider rk-slider ${props.className || props.class || ""}`.trim()}
        />
      }
    >
      <div
        id={props.id}
        class={`hf-slider-container rk-slider-container ${props.className || props.class || ""}`.trim()}
        style={{
          "--hf-slider-lo": `${loPct()}%`,
          "--hf-slider-hi": `${hiPct()}%`,
        }}
      >
        <div class="hf-slider__track rk-slider__track" aria-hidden="true">
          <div class="hf-slider__range rk-slider__range" />
        </div>
        <input
          type="range"
          aria-label={props.minAriaLabel ?? "Minimum"}
          aria-valuetext={props.minAriaValueText}
          value={rangeVal()[0]}
          min={min()}
          max={max()}
          step={step()}
          disabled={props.disabled}
          onInput={(e) => {
            const [, hi] = rangeVal();
            const next = Math.min(Number((e.target as HTMLInputElement).value), hi);
            props.onChange?.([next, hi]);
          }}
          class="hf-slider rk-slider hf-slider--range-lo rk-slider--range-lo"
        />
        <input
          type="range"
          aria-label={props.maxAriaLabel ?? "Maximum"}
          aria-valuetext={props.maxAriaValueText}
          value={rangeVal()[1]}
          min={min()}
          max={max()}
          step={step()}
          disabled={props.disabled}
          onInput={(e) => {
            const [lo] = rangeVal();
            const next = Math.max(Number((e.target as HTMLInputElement).value), lo);
            props.onChange?.([lo, next]);
          }}
          class="hf-slider rk-slider hf-slider--range-hi rk-slider--range-hi"
        />
      </div>
    </Show>
  );
};

export const RkSlider = Slider;
export default Slider;
