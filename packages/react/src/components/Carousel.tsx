import React, { useState } from "react";
import type { BaseCarouselProps } from "@rivet-kit/core";

export interface CarouselProps<T = unknown> extends BaseCarouselProps {
  value?: T[];
  itemTemplate?: (item: T) => React.ReactNode;
  className?: string;
}

export const Carousel = <T = unknown,>({
  value = [],
  itemTemplate,
  numVisible = 1,
  className = "",
}: CarouselProps<T>) => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, Math.max(value.length - numVisible, 0)));

  return (
    <div className={`hf-carousel rk-carousel ${className}`.trim()}>
      <button type="button" disabled={index === 0} onClick={prev} className="hf-carousel__prev">
        ‹
      </button>
      <div className="hf-carousel__content">
        <div
          className="hf-carousel__items"
          style={{ transform: `translateX(-${index * (100 / numVisible)}%)` }}
        >
          {value.map((item, idx) => (
            <div
              key={idx}
              className="hf-carousel__item"
              style={{ minWidth: `calc(${100 / numVisible}% - 1rem)` }}
            >
              {itemTemplate ? itemTemplate(item) : null}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled={index >= value.length - numVisible}
        onClick={next}
        className="hf-carousel__next"
      >
        ›
      </button>
    </div>
  );
};

export default Carousel;
