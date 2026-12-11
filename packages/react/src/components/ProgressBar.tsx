import React from "react";
import type { BaseProgressBarProps } from "@rivet-kit/core";

export {
  ProgressSpinner,
  Spinner,
  type ProgressSpinnerProps,
  type SpinnerProps,
} from "./ProgressSpinner";
export { Skeleton, type SkeletonProps } from "./Skeleton";

export interface ProgressBarProps extends BaseProgressBarProps {
  className?: string;
  "aria-label"?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value = 0,
  showValue = false,
  mode = "determinate",
  className = "",
  "aria-label": ariaLabel = "Progress",
}) => {
  const modeClass = mode === "indeterminate" ? "hf-progressbar--indeterminate" : "";
  return (
    <div
      className={`hf-progressbar rk-progressbar ${modeClass} ${className}`.trim()}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={mode === "determinate" ? value : undefined}
    >
      <div
        className="hf-progressbar__value"
        style={
          mode === "determinate" ? { width: `${Math.min(Math.max(value, 0), 100)}%` } : undefined
        }
      />
      {showValue && mode === "determinate" && (
        <span className="hf-progressbar__label">{value}%</span>
      )}
    </div>
  );
};

export default ProgressBar;
