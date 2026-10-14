import React from "react";
import type { BaseProgressBarProps } from "@rivet-kit/core";

export interface ProgressBarProps extends BaseProgressBarProps {
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value = 0,
  showValue = false,
  mode = "determinate",
  className = "",
}) => {
  return (
    <div
      className={`rk-progress-bar p-progressbar w-full h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden relative ${className}`.trim()}
      role="progressbar"
      aria-valuenow={mode === "determinate" ? value : undefined}
    >
      <div
        className={`h-full bg-emerald-600 rounded-full transition-all duration-300 ${mode === "indeterminate" ? "w-1/3 animate-pulse" : ""}`}
        style={
          mode === "determinate" ? { width: `${Math.min(Math.max(value, 0), 100)}%` } : undefined
        }
      />
      {showValue && mode === "determinate" && (
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700 dark:text-gray-200">
          {value}%
        </span>
      )}
    </div>
  );
};

export const ProgressSpinner: React.FC<{ size?: number; className?: string }> = ({
  size = 32,
  className = "",
}) => {
  return (
    <div
      className={`inline-block animate-spin rounded-full border-2 border-emerald-600 border-t-transparent ${className}`.trim()}
      style={{ width: size, height: size }}
      role="status"
    />
  );
};

export interface SkeletonProps {
  shape?: "rectangle" | "circle";
  size?: string;
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  shape = "rectangle",
  size,
  width,
  height,
  borderRadius,
  className = "",
}) => {
  const isCircle = shape === "circle";
  const w = size ?? width ?? "100%";
  const h = size ?? height ?? (isCircle ? "100%" : "1.2rem");

  return (
    <div
      className={`rk-skeleton p-skeleton bg-gray-200 dark:bg-gray-800 animate-pulse ${isCircle ? "rounded-full" : "rounded-md"} ${className}`.trim()}
      style={{
        width: w,
        height: h,
        borderRadius: borderRadius,
      }}
    />
  );
};

export default ProgressBar;
