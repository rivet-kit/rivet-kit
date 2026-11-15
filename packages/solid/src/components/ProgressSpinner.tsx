import type { BaseProgressSpinnerProps } from "@rivet-kit/core";
import type { Component } from "solid-js";

export interface ProgressSpinnerProps extends BaseProgressSpinnerProps {
  id?: string;
  size?: number;
  class?: string;
  className?: string;
}

export const ProgressSpinner: Component<ProgressSpinnerProps> = (props) => {
  const size = () => props.size ?? 32;

  return (
    <div
      id={props.id}
      class={`hf-progressspinner rk-progressspinner ${props.className || props.class || ""}`.trim()}
      style={{ width: `${size()}px`, height: `${size()}px` }}
      role="status"
    />
  );
};

export const Spinner = ProgressSpinner;
export const RkProgressSpinner = ProgressSpinner;
export const RkSpinner = ProgressSpinner;
export type SpinnerProps = ProgressSpinnerProps;
export default ProgressSpinner;
