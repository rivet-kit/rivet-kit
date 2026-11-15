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
    <div className={`hf-card rk-card ${className}`.trim()} {...rest}>
      {header && <div className="hf-card__header">{header}</div>}
      {title && <div className="hf-card__title">{title}</div>}
      {subtitle && <div className="hf-card__subtitle">{subtitle}</div>}
      {children && <div className="hf-card__content">{children}</div>}
      {footer && <div className="hf-card__footer">{footer}</div>}
    </div>
  );
};

export default Card;
