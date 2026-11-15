<script lang="ts">
  import type { BaseRatingProps } from "@rivet-kit/core";

  interface Props extends BaseRatingProps {
    value?: number;
    onchange?: (value: number) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable(0),
    stars = 5,
    readonly = false,
    disabled = false,
    onchange,
    class: className = "",
    ...restProps
  }: Props = $props();

  function selectStar(starIndex: number) {
    if (readonly || disabled) return;
    value = starIndex;
    onchange?.(starIndex);
  }
</script>

<div
  role="slider"
  aria-label="Rating"
  aria-valuenow={value}
  aria-valuemin={0}
  aria-valuemax={stars}
  aria-disabled={disabled || readonly}
  tabindex={disabled || readonly ? -1 : 0}
  class={`hf-rating rk-rating ${className}`.trim()}
  {...restProps}
>
  {#each Array.from({ length: stars }, (_, i) => i + 1) as starIndex (starIndex)}
    {@const active = starIndex <= value}
    <button
      type="button"
      tabindex="-1"
      disabled={disabled || readonly}
      aria-label={`${starIndex} of ${stars} stars`}
      class={`hf-rating-item hf-rating__item ${active ? "hf-rating-item--active hf-rating__item--active" : ""} ${readonly ? "hf-rating-item--readonly hf-rating__item--readonly" : ""}`.trim()}
      onclick={() => selectStar(starIndex)}
    >
      ★
    </button>
  {/each}
</div>
