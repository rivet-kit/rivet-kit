import React from "react";
import type { BaseFloatLabelProps } from "@rivet-kit/core";

export interface FloatLabelProps
  extends React.HTMLAttributes<HTMLDivElement>, BaseFloatLabelProps {}

export const FloatLabel: React.FC<FloatLabelProps> = ({ className = "", children, ...rest }) => {
  return (
    <div className={`p-float-label relative block ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
};

export default FloatLabel;
