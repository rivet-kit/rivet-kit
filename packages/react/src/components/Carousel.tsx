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
    <div
      className={`rk-carousel relative flex items-center gap-2 overflow-hidden ${className}`.trim()}
    >
      <button
        type="button"
        disabled={index === 0}
        onClick={prev}
        className="px-2 py-4 bg-gray-100 dark:bg-gray-800 disabled:opacity-40 rounded-lg cursor-pointer border-none z-10"
      >
        ‹
      </button>
      <div className="flex-1 overflow-hidden">
        <div
          className="flex transition-transform duration-300 gap-4"
          style={{ transform: `translateX(-${index * (100 / numVisible)}%)` }}
        >
          {value.map((item, idx) => (
            <div key={idx} style={{ minWidth: `calc(${100 / numVisible}% - 1rem)` }}>
              {itemTemplate ? itemTemplate(item) : null}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled={index >= value.length - numVisible}
        onClick={next}
        className="px-2 py-4 bg-gray-100 dark:bg-gray-800 disabled:opacity-40 rounded-lg cursor-pointer border-none z-10"
      >
        ›
      </button>
    </div>
  );
};

export default Carousel;
