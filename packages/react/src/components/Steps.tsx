import React from "react";
import type { BaseStepItem as StepItem, BaseStepsProps } from "@rivet-kit/core";

export type { StepItem };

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

export interface TimelineEvent {
  status?: string;
  date?: string;
  icon?: string;
  color?: string;
  content?: React.ReactNode;
}

export interface TimelineProps {
  value?: TimelineEvent[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ value = [], className = "" }) => {
  return (
    <div
      className={`rk-timeline p-timeline flex flex-col gap-6 relative pl-6 border-l-2 border-gray-200 dark:border-gray-800 ${className}`.trim()}
    >
      {value.map((item, index) => (
        <div key={index} className="relative">
          <span className="absolute -left-[31px] top-0 w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-white dark:ring-gray-900" />
          {item.status && (
            <div className="font-bold text-sm text-gray-800 dark:text-gray-200">{item.status}</div>
          )}
          {item.date && <div className="text-xs text-gray-500 mb-1">{item.date}</div>}
          {item.content && (
            <div className="text-sm text-gray-600 dark:text-gray-400">{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Steps;
