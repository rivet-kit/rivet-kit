import type { BaseImageProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { Show, createSignal } from "solid-js";

export interface ImageProps extends BaseImageProps {
  id?: string;
  class?: string;
  className?: string;
}

export const Image: Component<ImageProps> = (props) => {
  const [showPreview, setShowPreview] = createSignal(false);

  return (
    <span
      id={props.id}
      class={`hf-image rk-image ${props.preview ? "hf-image--previewable" : ""} ${props.className || props.class || ""}`.trim()}
    >
      <img
        src={props.src}
        alt={props.alt || ""}
        width={props.width}
        height={props.height}
        class="hf-image__img"
        onClick={() => props.preview && setShowPreview(true)}
      />
      <Show when={props.preview && showPreview()}>
        <div class="hf-image__preview-mask" onClick={() => setShowPreview(false)}>
          <img src={props.src} alt={props.alt || ""} class="hf-image__preview-img" />
        </div>
      </Show>
    </span>
  );
};

export const RkImage = Image;
export default Image;
