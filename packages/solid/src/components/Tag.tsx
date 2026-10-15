import type { BaseTagProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface TagProps extends BaseTagProps {
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Tag: Component<TagProps> = (props) => {
  const severityClass = () => (props.severity ? `hf-tag--${props.severity}` : "");
  const roundedClass = () => (props.rounded ? "hf-tag--rounded" : "");

  return (
    <span
      id={props.id}
      class={`hf-tag ${severityClass()} ${roundedClass()} ${props.className || props.class || ""}`.trim()}
    >
      <Show when={props.value}>{props.value}</Show>
      {props.children}
    </span>
  );
};

export const RkTag = Tag;
export default Tag;
