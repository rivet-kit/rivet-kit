import React from "react";

export interface FloatLabelProps extends React.HTMLAttributes<HTMLDivElement> {}

export const FloatLabel: React.FC<FloatLabelProps> = ({ className = "", children, ...rest }) => {
  return (
    <div className={`p-float-label relative block ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
};

export default FloatLabel;
