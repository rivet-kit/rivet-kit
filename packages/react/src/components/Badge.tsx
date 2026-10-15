import React from "react";
import type { BaseBadgeProps } from "@rivet-kit/core";

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "size">, BaseBadgeProps {}

export const Badge: React.FC<BadgeProps> = ({
  value = "",
  severity = "info",
  size,
  className = "",
  children,
  ...rest
}) => {
  const sizeClass = size ? `hf-badge--${size}` : "";
  const severityClass = severity ? `hf-badge--${severity}` : "";

  const classNames = ["hf-badge", "rk-badge", sizeClass, severityClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classNames} {...rest}>
      {children ?? value}
    </span>
  );
};

export default Badge;
