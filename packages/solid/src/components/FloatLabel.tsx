import type { BaseFloatLabelProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface FloatLabelProps extends BaseFloatLabelProps {
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const FloatLabel: Component<FloatLabelProps> = (props) => {
  return (
    <div
      id={props.id}
      class={`hf-floatlabel rk-floatlabel ${props.className || props.class || ""}`.trim()}
    >
      {props.children}
    </div>
  );
};

export const RkFloatLabel = FloatLabel;
export default FloatLabel;
