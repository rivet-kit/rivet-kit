import React from "react";
import type { BaseBadgeProps } from "@rivet-kit/core";

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "size">, BaseBadgeProps {}

export const Badge: React.FC<BadgeProps> = ({
  value = "",
  severity = "info",
  size,
  dot = false,
  pill = false,
  className = "",
  children,
  ...rest
}) => {
  const sizeClass = size ? `hf-badge--${size}` : "";
  const severityClass = severity ? `hf-badge--${severity}` : "";
  const dotClass = dot ? "hf-badge--dot" : "";
  const pillClass = pill ? "hf-badge--pill" : "";

  const classNames = [
    "hf-badge",
    "rk-badge",
    sizeClass,
    severityClass,
    dotClass,
    pillClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classNames} {...rest}>
      {!dot && (children ?? value)}
    </span>
  );
};

export default Badge;
