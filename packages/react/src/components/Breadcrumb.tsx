import React from "react";
import type { BaseBreadcrumbItem as BreadcrumbItem, BaseBreadcrumbProps } from "@rivet-kit/core";

export type { BreadcrumbItem };

export interface BreadcrumbProps extends BaseBreadcrumbProps {
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ model = [], home, className = "" }) => {
  return (
    <nav
      className={`hf-breadcrumb rk-breadcrumb ${className}`.trim()}
      aria-label="Breadcrumb"
    >
      {home && (
        <span className="hf-breadcrumb__item">
          {home.url ? (
            <a href={home.url} className="hf-breadcrumb__link">
              {home.icon ? <i className={home.icon} /> : "Home"}
            </a>
          ) : (
            <span className="hf-breadcrumb__home">
              {home.icon ? <i className={home.icon} /> : "Home"}
            </span>
          )}
          <span className="hf-breadcrumb__separator">/</span>
        </span>
      )}
      {model.map((item, index) => (
        <React.Fragment key={index}>
          {item.url ? (
            <a href={item.url} className="hf-breadcrumb__link">
              {item.icon && <i className={`${item.icon} hf-breadcrumb__icon`} />}
              {item.label}
            </a>
          ) : (
            <span className="hf-breadcrumb__label">
              {item.icon && <i className={`${item.icon} hf-breadcrumb__icon`} />}
              {item.label}
            </span>
          )}
          {index < model.length - 1 && <span className="hf-breadcrumb__separator">/</span>}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
