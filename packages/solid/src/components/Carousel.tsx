import type { BaseCarouselProps } from "@rivet-kit/core";
import type { JSX } from "solid-js";
import { For, createSignal } from "solid-js";

export interface CarouselProps<T = unknown> extends BaseCarouselProps {
  value?: T[];
  itemTemplate?: (item: T, index: number) => JSX.Element;
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export function Carousel<T = unknown>(props: CarouselProps<T>): JSX.Element {
  const [index, setIndex] = createSignal(0);
  const items = () => props.value || [];
  const numVisible = () => props.numVisible || 1;

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () =>
    setIndex((i) => Math.min(i + 1, Math.max(items().length - numVisible(), 0)));

  return (
    <div
      id={props.id}
      class={`hf-carousel rk-carousel ${props.className || props.class || ""}`.trim()}
    >
      <button
        type="button"
        disabled={index() === 0}
        onClick={prev}
        class="hf-carousel__prev"
        aria-label="Previous"
      >
        ‹
      </button>
      <div class="hf-carousel__content">
        <div
          class="hf-carousel__items"
          style={{ transform: `translateX(-${index() * (100 / numVisible())}%)` }}
        >
          <For each={items()}>
            {(item, idx) => (
              <div
                class="hf-carousel__item"
                style={{ "min-width": `calc(${100 / numVisible()}% - 1rem)` }}
              >
                {props.itemTemplate ? props.itemTemplate(item, idx()) : String(item)}
              </div>
            )}
          </For>
          {props.children}
        </div>
      </div>
      <button
        type="button"
        disabled={index() >= Math.max(items().length - numVisible(), 0)}
        onClick={next}
        class="hf-carousel__next"
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
}

export const RkCarousel = Carousel;
export default Carousel;
