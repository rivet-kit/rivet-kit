import React from "react";
import type { BaseDividerProps } from "@rivet-kit/core";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement>, BaseDividerProps {}

export const Divider: React.FC<DividerProps> = ({
  layout = "horizontal",
  type = "solid",
  align = "left",
  className = "",
  children,
  ...rest
}) => {
  const classNames = [
    "hf-divider rk-divider",
    `hf-divider--${layout}`,
    `hf-divider--${type}`,
    `hf-divider--align-${align}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames} role="separator" {...rest}>
      {children && (
        <div className="hf-divider__content">{children}</div>
      )}
    </div>
  );
};

export default Divider;
