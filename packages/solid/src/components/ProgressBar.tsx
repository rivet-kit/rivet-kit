import type { BaseProgressBarProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { Show } from "solid-js";

export interface ProgressBarProps extends BaseProgressBarProps {
  id?: string;
  class?: string;
  className?: string;
  "aria-label"?: string;
}

export const ProgressBar: Component<ProgressBarProps> = (props) => {
  const mode = () => props.mode || "determinate";
  const modeClass = () => (mode() === "indeterminate" ? "hf-progressbar--indeterminate" : "");
  const value = () => props.value ?? 0;
  const clamped = () => Math.min(Math.max(value(), 0), 100);

  return (
    <div
      id={props.id}
      class={`hf-progressbar rk-progressbar ${modeClass()} ${props.className || props.class || ""}`.trim()}
      role="progressbar"
      aria-label={props["aria-label"] ?? "Progress"}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={mode() === "determinate" ? value() : undefined}
    >
      <div
        class="hf-progressbar__value"
        style={mode() === "determinate" ? { width: `${clamped()}%` } : undefined}
      />
      <Show when={props.showValue && mode() === "determinate"}>
        <span class="hf-progressbar__label">{value()}%</span>
      </Show>
    </div>
  );
};

export const RkProgressBar = ProgressBar;
export default ProgressBar;
