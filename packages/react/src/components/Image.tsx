import React, { useState } from "react";
import type { BaseImageProps, BaseCarouselProps } from "@rivet-kit/core";

export interface ImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "width" | "height">, BaseImageProps {}

export const Image: React.FC<ImageProps> = ({
  preview = false,
  className = "",
  alt = "",
  ...rest
}) => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <>
      <img
        alt={alt}
        className={`rk-image rounded-lg max-w-full h-auto ${preview ? "cursor-pointer hover:opacity-90 transition-opacity" : ""} ${className}`.trim()}
        onClick={() => preview && setShowPreview(true)}
        {...rest}
      />
      {preview && showPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setShowPreview(false)}
        >
          <img
            alt={alt}
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
            {...rest}
          />
        </div>
      )}
    </>
  );
};

export interface CarouselProps extends BaseCarouselProps {
  itemTemplate?: (item: any) => React.ReactNode;
  className?: string;
}

export const Carousel: React.FC<CarouselProps> = ({
  value = [],
  itemTemplate,
  numVisible = 1,
  className = "",
}) => {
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

export default Image;
