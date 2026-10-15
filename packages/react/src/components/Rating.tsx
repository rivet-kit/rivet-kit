import React from "react";
import type { BaseRatingProps } from "@rivet-kit/core";

export interface RatingProps extends BaseRatingProps {
  value?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export const Rating: React.FC<RatingProps> = ({
  value = 0,
  onChange,
  stars = 5,
  readonly = false,
  disabled = false,
  className = "",
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (readonly || disabled) return;

    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange?.(Math.min(stars, value + 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange?.(Math.max(0, value - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      onChange?.(0);
    } else if (e.key === "End") {
      e.preventDefault();
      onChange?.(stars);
    }
  };

  return (
    <div
      role="slider"
      aria-label="Rating"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={stars}
      aria-disabled={disabled || readonly}
      tabIndex={disabled || readonly ? -1 : 0}
      onKeyDown={handleKeyDown}
      className={`hf-rating rk-rating outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg ${className}`.trim()}
    >
      {Array.from({ length: stars }).map((_, i) => {
        const starIndex = i + 1;
        const active = starIndex <= value;
        return (
          <button
            key={starIndex}
            type="button"
            tabIndex={-1}
            disabled={disabled || readonly}
            aria-label={`${starIndex} of ${stars} stars`}
            className={`hf-rating-item ${active ? "hf-rating-item--active" : ""} ${readonly ? "hf-rating-item--readonly" : ""}`}
            onClick={() => !readonly && !disabled && onChange?.(starIndex)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
};

export default Rating;
