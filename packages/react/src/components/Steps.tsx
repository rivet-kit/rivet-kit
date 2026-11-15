import React from "react";
import type { BaseStepItem as StepItem, BaseStepsProps } from "@rivet-kit/core";

export type { StepItem };
export { Timeline, type TimelineProps, type TimelineEvent } from "./Timeline";

export interface StepsProps extends BaseStepsProps {
  onSelect?: (index: number) => void;
  className?: string;
}

export const Steps: React.FC<StepsProps> = ({
  model = [],
  activeIndex = 0,
  onSelect,
  className = "",
}) => {
  return (
    <nav
      className={`hf-steps rk-steps ${className}`.trim()}
    >
      {model.map((step, index) => {
        const isCurrent = index === activeIndex;
        const isCompleted = index < activeIndex;

        return (
          <div
            key={index}
            className={`hf-steps__item ${isCurrent ? "hf-steps__item--active" : ""} ${isCompleted ? "hf-steps__item--completed" : ""}`.trim()}
            onClick={() => onSelect?.(index)}
          >
            <div className="hf-steps__number">
              {isCompleted ? "✓" : index + 1}
            </div>
            {step.label && (
              <span className="hf-steps__label">
                {step.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Steps;
