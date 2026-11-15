import React from "react";
import type { BaseFloatLabelProps } from "@rivet-kit/core";

export interface FloatLabelProps
  extends React.HTMLAttributes<HTMLDivElement>, BaseFloatLabelProps {}

export const FloatLabel: React.FC<FloatLabelProps> = ({ className = "", children, ...rest }) => {
  return (
    <div className={`hf-floatlabel rk-floatlabel ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
};

export default FloatLabel;
