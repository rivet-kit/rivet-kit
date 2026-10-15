import type { BaseBadgeProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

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
      props.severity && props.severity !== "primary" ? `hf-badge--${props.severity}` : "",
      props.size ? `hf-badge--${props.size}` : "",
      props.className || props.class || "",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <span id={props.id} class={classes()}>
      {props.value}
      {props.children}
    </span>
  );
};

export const RkBadge = Badge;
export default Badge;
