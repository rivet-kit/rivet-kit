import type { BaseStepItem as StepItem, BaseStepsProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { For, Show } from "solid-js";

export type { StepItem };

export interface StepsProps extends BaseStepsProps {
  id?: string;
  onSelect?: (index: number) => void;
  class?: string;
  className?: string;
}

export const Steps: Component<StepsProps> = (props) => {
  const activeIndex = () => props.activeIndex ?? 0;

  return (
    <nav id={props.id} class={`hf-steps rk-steps ${props.className || props.class || ""}`.trim()}>
      <For each={props.model || []}>
        {(step, index) => {
          const isCurrent = () => index() === activeIndex();
          const isCompleted = () => index() < activeIndex();
          return (
            <div
              class={`hf-steps__item ${isCurrent() ? "hf-steps__item--active" : ""} ${isCompleted() ? "hf-steps__item--completed" : ""}`.trim()}
              onClick={() => !props.readonly && props.onSelect?.(index())}
            >
              <div class="hf-steps__number">{isCompleted() ? "✓" : index() + 1}</div>
              <Show when={step.label}>
                <span class="hf-steps__label hf-steps__title">{step.label}</span>
              </Show>
            </div>
          );
        }}
      </For>
    </nav>
  );
};

export const RkSteps = Steps;
export default Steps;
