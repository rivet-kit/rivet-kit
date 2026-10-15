import React from "react";
import type { BaseSkeletonProps } from "@rivet-kit/core";

export interface SkeletonProps extends BaseSkeletonProps {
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

export default Skeleton;
