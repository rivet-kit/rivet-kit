import React from "react";
import type { BaseProgressSpinnerProps } from "@rivet-kit/core";

export interface ProgressSpinnerProps extends BaseProgressSpinnerProps {
  size?: number;
  className?: string;
}

export const ProgressSpinner: React.FC<ProgressSpinnerProps> = ({ size = 32, className = "" }) => {
  return (
    <div
      className={`hf-progressspinner rk-progressspinner ${className}`.trim()}
      style={{ width: size, height: size }}
      role="status"
    />
  );
};

export const Spinner = ProgressSpinner;
export type SpinnerProps = ProgressSpinnerProps;

export default ProgressSpinner;
