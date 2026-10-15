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
  return (
    <div className={`hf-rating rk-rating ${className}`.trim()}>
      {Array.from({ length: stars }).map((_, i) => {
        const starIndex = i + 1;
        const active = starIndex <= value;
        return (
          <button
            key={starIndex}
            type="button"
            disabled={disabled || readonly}
            aria-label={`${starIndex} of ${stars} stars`}
            className={`hf-rating-item ${active ? "hf-rating-item--active" : ""} ${readonly ? "hf-rating-item--readonly" : ""}`}
            onClick={() => !readonly && onChange?.(starIndex)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
};

export default Rating;
