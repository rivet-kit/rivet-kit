import React from "react";
import type { BaseButtonProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon";
import type { IconName } from "../icons/icon.types";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size">, BaseButtonProps {}

const SEVERITIES = new Set([
  "primary",
  "secondary",
  "success",
  "info",
  "warn",
  "warning",
  "danger",
  "contrast",
]);
const VARIANTS = new Set(["solid", "outlined", "ghost", "link"]);

export const Button: React.FC<ButtonProps> = ({
  label = "",
  type = "button",
  disabled = false,
  variant,
  severity,
  size = "md",
  rounded = false,
  text = false,
  icon = "",
  loading = false,
  onClick,
  className = "",
  children,
  ...rest
}) => {
  let resolvedVariant = "solid";
  let resolvedSeverity = "primary";

  // Backward compatibility: if variant is passed a severity name
  if (variant && SEVERITIES.has(variant)) {
    resolvedSeverity = variant === "warning" ? "warn" : variant;
  } else if (variant && VARIANTS.has(variant)) {
    resolvedVariant = variant;
  }

  if (severity) {
    resolvedSeverity = severity === "warning" ? "warn" : severity;
  }

  // If both variant and severity passed, and variant was a severity, variant won in legacy contract
  if (variant && SEVERITIES.has(variant)) {
    resolvedSeverity = variant === "warning" ? "warn" : variant;
  }

  const normalizedSize = (size || "md").toLowerCase();
  const resolvedSize =
    normalizedSize === "small" ? "sm" : normalizedSize === "large" ? "lg" : normalizedSize;

  const getIconName = (): IconName | undefined => {
    if (!icon) return undefined;
    const normalized = icon.trim();
    if (!normalized) return undefined;
    const matches = normalized.match(/(?:^|\s)([a-zA-Z][a-zA-Z0-9-]*)$/);
    return (matches ? matches[1] : normalized) as IconName;
  };

  const iconName = getIconName();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    onClick?.(e);
  };

  const isIconOnly = Boolean(iconName && !label && !children);

  const classNames = [
    "hf-btn",
    `hf-btn--${resolvedVariant}`,
    `hf-btn--${resolvedSeverity}`,
    `hf-btn--${resolvedSize}`,
    rounded ? "hf-btn--rounded" : "",
    text ? "hf-btn--text" : "",
    isIconOnly ? "hf-btn--icon-only" : "",
    loading ? "hf-btn--loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={classNames}
      aria-busy={loading ? true : undefined}
      onClick={handleClick}
      {...rest}
    >
      {iconName && (
        <span className="hf-btn__icon" aria-hidden="true">
          <HfIcon name={iconName} size="1em" />
        </span>
      )}
      {(label || children) && <span className="hf-btn__label">{children ?? label}</span>}
      {loading && <span className="hf-btn__spinner" aria-label="Loading" />}
    </button>
  );
};

export default Button;
