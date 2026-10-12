import React from "react";

export interface RatingProps {
  value?: number;
  onChange?: (value: number) => void;
  stars?: number;
  readonly?: boolean;
  disabled?: boolean;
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
    <div className={`hf-rating inline-flex items-center gap-1 ${className}`.trim()}>
      {Array.from({ length: stars }).map((_, i) => {
        const starIndex = i + 1;
        const active = starIndex <= value;
        return (
          <button
            key={starIndex}
            type="button"
            disabled={disabled || readonly}
            className={`cursor-pointer bg-transparent border-none p-0.5 text-base ${active ? "text-amber-400" : "text-gray-300 dark:text-gray-600"} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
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
