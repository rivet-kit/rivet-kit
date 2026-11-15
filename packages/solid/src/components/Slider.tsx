import type { BaseSliderProps } from "@rivet-kit/core";
import type { Component } from "solid-js";

export interface SliderProps extends BaseSliderProps {
  id?: string;
  name?: string;
  value?: number;
  onChange?: (value: number) => void;
  class?: string;
  className?: string;
}

export const Slider: Component<SliderProps> = (props) => {
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 100;
  const step = () => props.step ?? 1;
  const val = () => props.value ?? 0;

  return (
    <input
      id={props.id}
      name={props.name}
      type="range"
      role="slider"
      aria-valuenow={val()}
      aria-valuemin={min()}
      aria-valuemax={max()}
      value={val()}
      min={min()}
      max={max()}
      step={step()}
      disabled={props.disabled}
      onInput={(e) => props.onChange?.(Number((e.target as HTMLInputElement).value))}
      onChange={(e) => props.onChange?.(Number((e.target as HTMLInputElement).value))}
      class={`hf-slider rk-slider ${props.className || props.class || ""}`.trim()}
    />
  );
};

export const RkSlider = Slider;
export default Slider;
