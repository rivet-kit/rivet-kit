<script lang="ts">
  import type { BaseCarouselProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseCarouselProps {
    value?: unknown[];
    numVisible?: number;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    value = [],
    numVisible = 1,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();

  let index = $state(0);

  function prev() {
    index = Math.max(index - 1, 0);
  }

  function next() {
    index = Math.min(index + 1, Math.max(value.length - numVisible, 0));
  }
</script>

<div class={`hf-carousel rk-carousel ${className}`.trim()} {...restProps}>
  <button
    type="button"
    disabled={index === 0}
    onclick={prev}
    class="hf-carousel__prev"
    aria-label="Previous"
  >
    ‹
  </button>
  <div class="hf-carousel__content">
    <div
      class="hf-carousel__items"
      style={`transform: translateX(-${index * (100 / numVisible)}%)`}
    >
      {#each value as item, idx (idx)}
        <div
          class="hf-carousel__item"
          style={`min-width: calc(${100 / numVisible}% - 1rem)`}
        >
          {String(item)}
        </div>
      {/each}
      {#if children}
        {@render children()}
      {/if}
    </div>
  </div>
  <button
    type="button"
    disabled={index >= Math.max(value.length - numVisible, 0)}
    onclick={next}
    class="hf-carousel__next"
    aria-label="Next"
  >
    ›
  </button>
</div>
