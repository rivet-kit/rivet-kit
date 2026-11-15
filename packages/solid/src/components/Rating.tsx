import type { BaseRatingProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { For } from "solid-js";

export interface RatingProps extends BaseRatingProps {
  id?: string;
  value?: number;
  onChange?: (value: number) => void;
  class?: string;
  className?: string;
}

export const Rating: Component<RatingProps> = (props) => {
  const stars = () => props.stars ?? 5;
  const val = () => props.value ?? 0;

  return (
    <div
      id={props.id}
      role="slider"
      aria-label="Rating"
      aria-valuenow={val()}
      aria-valuemin={0}
      aria-valuemax={stars()}
      aria-disabled={props.disabled || props.readonly}
      tabIndex={props.disabled || props.readonly ? -1 : 0}
      class={`hf-rating rk-rating ${props.className || props.class || ""}`.trim()}
    >
      <For each={Array.from({ length: stars() }, (_, i) => i + 1)}>
        {(starIndex) => {
          const active = () => starIndex <= val();
          return (
            <button
              type="button"
              tabIndex={-1}
              disabled={props.disabled || props.readonly}
              aria-label={`${starIndex} of ${stars()} stars`}
              class={`hf-rating-item hf-rating__item ${active() ? "hf-rating-item--active hf-rating__item--active" : ""} ${props.readonly ? "hf-rating-item--readonly hf-rating__item--readonly" : ""}`.trim()}
              onClick={() => !props.readonly && !props.disabled && props.onChange?.(starIndex)}
            >
              ★
            </button>
          );
        }}
      </For>
    </div>
  );
};

export const RkRating = Rating;
export default Rating;
