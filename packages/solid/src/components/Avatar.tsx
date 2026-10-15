import type { BaseAvatarProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface AvatarProps extends BaseAvatarProps {
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Avatar: Component<AvatarProps> = (props) => {
  const sizeClass = () => (props.size ? `hf-avatar--${props.size}` : "");
  const shapeClass = () => (props.shape ? `hf-avatar--${props.shape}` : "");

  return (
    <div
      id={props.id}
      class={`hf-avatar ${sizeClass()} ${shapeClass()} ${props.className || props.class || ""}`.trim()}
    >
      <Show when={props.image}>
        <img src={props.image} alt={props.label || "Avatar"} class="hf-avatar__image" />
      </Show>
      <Show when={!props.image && props.label}>
        <span class="hf-avatar__fallback">{props.label}</span>
      </Show>
      <Show when={!props.image && !props.label}>{props.children}</Show>
    </div>
  );
};

export const RkAvatar = Avatar;
export default Avatar;
