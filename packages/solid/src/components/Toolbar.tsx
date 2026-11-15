import type { BaseToolbarProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface ToolbarProps extends BaseToolbarProps {
  id?: string;
  start?: JSX.Element;
  center?: JSX.Element;
  end?: JSX.Element;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Toolbar: Component<ToolbarProps> = (props) => {
  return (
    <div
      id={props.id}
      class={`hf-toolbar rk-toolbar ${props.className || props.class || ""}`.trim()}
      role="toolbar"
    >
      <div class="hf-toolbar__start rk-toolbar__start">{props.start}</div>
      <Show when={props.center}>
        <div class="hf-toolbar__center rk-toolbar__center">{props.center}</div>
      </Show>
      <div class="hf-toolbar__end rk-toolbar__end">{props.end ?? props.children}</div>
    </div>
  );
};

export const RkToolbar = Toolbar;
export default Toolbar;
