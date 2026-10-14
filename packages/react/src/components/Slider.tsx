import React from "react";
import type { BaseSliderProps } from "@rivet-kit/core";

export interface SliderProps extends BaseSliderProps {
  value?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export const Slider: React.FC<SliderProps> = ({
  value = 0,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  className = "",
}) => {
  return (
    <input
      type="range"
      value={value}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onChange={(e) => onChange?.(Number(e.target.value))}
      className={`hf-slider w-full ${className}`.trim()}
    />
  );
};

export default Slider;
