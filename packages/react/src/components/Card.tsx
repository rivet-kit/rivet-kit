import React from "react";
import type { BaseCardProps } from "@rivet-kit/core";

export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">, BaseCardProps<React.ReactNode> {}

export const Card: React.FC<CardProps> = ({
  header,
  title,
  subtitle,
  footer,
  className = "",
  children,
  ...rest
}) => {
  return (
    <div className={`hf-card rk-card p-card ${className}`.trim()} {...rest}>
      {header && <div className="hf-card__header p-card-header">{header}</div>}
      {title && <div className="hf-card__title p-card-title">{title}</div>}
      {subtitle && <div className="hf-card__subtitle p-card-subtitle">{subtitle}</div>}
      {children && <div className="hf-card__content p-card-content">{children}</div>}
      {footer && <div className="hf-card__footer p-card-footer">{footer}</div>}
    </div>
  );
};

export default Card;
