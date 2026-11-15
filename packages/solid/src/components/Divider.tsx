import type { BaseDividerProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface DividerProps extends BaseDividerProps {
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Divider: Component<DividerProps> = (props) => {
  const classes = () =>
    [
      "hf-divider rk-divider",
      `hf-divider--${props.layout || "horizontal"}`,
      `hf-divider--${props.type || "solid"}`,
      `hf-divider--align-${props.align || "left"}`,
      props.className || props.class,
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <div id={props.id} class={classes()} role="separator">
      <Show when={props.children}>
        <div class="hf-divider__content">{props.children}</div>
      </Show>
    </div>
  );
};

export const RkDivider = Divider;
export default Divider;
