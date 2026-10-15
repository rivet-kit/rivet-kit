import React from "react";
import type { BaseSliderProps } from "@rivet-kit/core";

export interface SliderProps
  extends
    Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      "value" | "onChange" | "min" | "max" | "step"
    >,
    BaseSliderProps {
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
  ...rest
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === "Home") {
      e.preventDefault();
      onChange?.(min);
    } else if (e.key === "End") {
      e.preventDefault();
      onChange?.(max);
    }
  };

  return (
    <input
      type="range"
      role="slider"
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      value={value}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onKeyDown={handleKeyDown}
      onChange={(e) => onChange?.(Number(e.target.value))}
      className={`hf-slider ${className}`.trim()}
      {...rest}
    />
  );
};

export default Slider;
