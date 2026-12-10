import React from "react";
import type { BaseSliderProps } from "@rivet-kit/core";

type NativeInputAttrs = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "min" | "max" | "step"
>;

export interface SingleSliderProps extends NativeInputAttrs, BaseSliderProps {
  range?: false;
  value?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export interface RangeSliderProps extends NativeInputAttrs, BaseSliderProps {
  range: true;
  value?: [number, number];
  onChange?: (value: [number, number]) => void;
  className?: string;
}

export type SliderProps = SingleSliderProps | RangeSliderProps;

export const Slider: React.FC<SliderProps> = (props) => {
  const {
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    ariaLabel,
    ariaValueText,
    minAriaLabel = "Minimum",
    maxAriaLabel = "Maximum",
    minAriaValueText,
    maxAriaValueText,
    className = "",
  } = props;

  if (props.range) {
    const {
      range: _range,
      value = [min, max],
      onChange,
      min: _min,
      max: _max,
      step: _step,
      disabled: _disabled,
      ariaLabel: _ariaLabel,
      ariaValueText: _ariaValueText,
      minAriaLabel: _minAriaLabel,
      maxAriaLabel: _maxAriaLabel,
      minAriaValueText: _minAriaValueText,
      maxAriaValueText: _maxAriaValueText,
      className: _className,
      id,
      style,
      ...rest
    } = props;
    const [lo, hi] = Array.isArray(value) ? value : [min, max];
    const span = max - min;
    const loPct = span > 0 ? Math.max(0, Math.min(100, ((lo - min) / span) * 100)) : 0;
    const hiPct = span > 0 ? Math.max(0, Math.min(100, ((hi - min) / span) * 100)) : 100;

    return (
      <div
        id={id}
        className={`hf-slider-container rk-slider-container ${className}`.trim()}
        style={
          {
            ...style,
            "--hf-slider-lo": `${loPct}%`,
            "--hf-slider-hi": `${hiPct}%`,
          } as React.CSSProperties
        }
      >
        <div className="hf-slider__track rk-slider__track" aria-hidden="true">
          <div className="hf-slider__range rk-slider__range" />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          disabled={disabled}
          aria-label={minAriaLabel}
          aria-valuetext={minAriaValueText}
          onChange={(e) => {
            const next = Math.min(Number(e.target.value), hi);
            onChange?.([next, hi]);
          }}
          className="hf-slider rk-slider hf-slider--range-lo rk-slider--range-lo"
          {...rest}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          disabled={disabled}
          aria-label={maxAriaLabel}
          aria-valuetext={maxAriaValueText}
          onChange={(e) => {
            const next = Math.max(Number(e.target.value), lo);
            onChange?.([lo, next]);
          }}
          className="hf-slider rk-slider hf-slider--range-hi rk-slider--range-hi"
          {...rest}
        />
      </div>
    );
  }

  const {
    range: _range,
    value = 0,
    onChange,
    min: _min,
    max: _max,
    step: _step,
    disabled: _disabled,
    ariaLabel: _ariaLabel,
    ariaValueText: _ariaValueText,
    minAriaLabel: _minAriaLabel,
    maxAriaLabel: _maxAriaLabel,
    minAriaValueText: _minAriaValueText,
    maxAriaValueText: _maxAriaValueText,
    className: _className,
    ...rest
  } = props;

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
      aria-label={ariaLabel}
      aria-valuetext={ariaValueText}
      value={value}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onKeyDown={handleKeyDown}
      onChange={(e) => onChange?.(Number(e.target.value))}
      className={`hf-slider rk-slider ${className}`.trim()}
      {...rest}
    />
  );
};

export default Slider;
