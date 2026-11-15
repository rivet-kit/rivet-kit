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
    <span className={`hf-image rk-image ${preview ? "hf-image--previewable" : ""} ${className}`.trim()}>
      <img
        alt={alt}
        className="hf-image__img"
        onClick={() => preview && setShowPreview(true)}
        {...rest}
      />
      {preview && showPreview && (
        <div
          className="hf-image__preview-mask"
          onClick={() => setShowPreview(false)}
        >
          <img
            alt={alt}
            className="hf-image__preview-img"
            {...rest}
          />
        </div>
      )}
    </span>
  );
};

export default Image;
