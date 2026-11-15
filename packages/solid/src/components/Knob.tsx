import type { BaseKnobProps } from "@rivet-kit/core";
import type { Component } from "solid-js";

export interface KnobProps extends BaseKnobProps {
  id?: string;
  value?: number;
  class?: string;
  className?: string;
}

export const Knob: Component<KnobProps> = (props) => {
  const size = () => props.size ?? 100;
  const strokeWidth = () => props.strokeWidth ?? 14;
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 100;
  const val = () => props.value ?? 0;
  const radius = () => (size() - strokeWidth()) / 2;
  const circumference = () => 2 * Math.PI * radius();
  const percentage = () => Math.min(Math.max((val() - min()) / (max() - min() || 1), 0), 1);
  const strokeDashoffset = () => circumference() - percentage() * circumference();

  return (
    <div
      id={props.id}
      class={`hf-knob rk-knob ${props.className || props.class || ""}`.trim()}
      style={{ width: `${size()}px`, height: `${size()}px` }}
    >
      <svg width={size()} height={size()} class="hf-knob__svg">
        <circle
          cx={size() / 2}
          cy={size() / 2}
          r={radius()}
          class="hf-knob__track"
          stroke={props.rangeColor || "rgba(23, 49, 36, 0.12)"}
          stroke-width={strokeWidth()}
          fill="none"
        />
        <circle
          cx={size() / 2}
          cy={size() / 2}
          r={radius()}
          class="hf-knob__progress"
          stroke={props.valueColor || "var(--color-primary, #3a9153)"}
          stroke-width={strokeWidth()}
          stroke-dasharray={String(circumference())}
          stroke-dashoffset={String(strokeDashoffset())}
          stroke-linecap="round"
          fill="none"
        />
      </svg>
      <span class="hf-knob__value">{val()}</span>
    </div>
  );
};

export const RkKnob = Knob;
export default Knob;
