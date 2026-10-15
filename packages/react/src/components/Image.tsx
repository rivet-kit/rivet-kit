import React, { useState } from "react";
import type { BaseImageProps } from "@rivet-kit/core";

export { Carousel, type CarouselProps } from "./Carousel";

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

export default Image;
