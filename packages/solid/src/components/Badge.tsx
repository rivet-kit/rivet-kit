import type { BaseBadgeProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface BadgeProps extends BaseBadgeProps {
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Badge: Component<BadgeProps> = (props) => {
  const classes = () =>
    [
      "hf-badge",
      "rk-badge",
      `hf-badge--${props.severity || "primary"}`,
      props.size ? `hf-badge--${props.size}` : "",
      props.dot ? "hf-badge--dot" : "",
      props.pill ? "hf-badge--pill" : "",
      props.className || props.class || "",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <span id={props.id} class={classes()}>
      <Show when={!props.dot}>
        {props.value}
        {props.children}
      </Show>
    </span>
  );
};

export const RkBadge = Badge;
export default Badge;
