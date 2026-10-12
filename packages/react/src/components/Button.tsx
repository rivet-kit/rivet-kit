import React from "react";
import HfIcon from "./HfIcon";
import type { IconName } from "../icons/icon.types";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  variant?: "primary" | "secondary" | "success" | "danger" | "ghost";
  severity?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "small" | "large";
  rounded?: boolean;
  text?: boolean;
  icon?: string;
  loading?: boolean;
}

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
  const resolvedVariant = variant ?? severity ?? "primary";
  const normalizedSize = size.toLowerCase();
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

  const classNames = [
    "hf-btn",
    `hf-btn--${resolvedVariant}`,
    `hf-btn--${resolvedSize}`,
    rounded ? "hf-btn--rounded" : "",
    text ? "hf-btn--text" : "",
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
