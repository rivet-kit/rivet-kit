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
      className={`rk-steps p-steps flex justify-between items-center w-full ${className}`.trim()}
    >
      {model.map((step, index) => {
        const isCurrent = index === activeIndex;
        const isCompleted = index < activeIndex;

        return (
          <div
            key={index}
            className="flex-1 flex flex-col items-center relative cursor-pointer"
            onClick={() => onSelect?.(index)}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs z-10 transition-colors ${
                isCurrent
                  ? "bg-emerald-600 text-white ring-4 ring-emerald-100 dark:ring-emerald-950"
                  : isCompleted
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-200 dark:bg-gray-800 text-gray-500"
              }`}
            >
              {isCompleted ? "✓" : index + 1}
            </div>
            {step.label && (
              <span
                className={`text-xs mt-2 font-medium ${isCurrent ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-gray-500"}`}
              >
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
