import React from "react";
import type { BaseBreadcrumbItem as BreadcrumbItem, BaseBreadcrumbProps } from "@rivet-kit/core";

export type { BreadcrumbItem };

export interface BreadcrumbProps extends BaseBreadcrumbProps {
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ model = [], home, className = "" }) => {
  return (
    <nav
      className={`rk-breadcrumb p-breadcrumb flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 ${className}`.trim()}
      aria-label="Breadcrumb"
    >
      {home && (
        <span className="inline-flex items-center">
          {home.url ? (
            <a href={home.url} className="hover:text-emerald-600">
              {home.icon ? <i className={home.icon} /> : "Home"}
            </a>
          ) : (
            <span className="text-gray-400">
              {home.icon ? <i className={home.icon} /> : "Home"}
            </span>
          )}
          <span className="mx-2 text-gray-400">/</span>
        </span>
      )}
      {model.map((item, index) => (
        <React.Fragment key={index}>
          {item.url ? (
            <a href={item.url} className="hover:text-emerald-600 font-medium">
              {item.icon && <i className={`${item.icon} mr-1`} />}
              {item.label}
            </a>
          ) : (
            <span className="font-medium text-gray-800 dark:text-gray-200">
              {item.icon && <i className={`${item.icon} mr-1`} />}
              {item.label}
            </span>
          )}
          {index < model.length - 1 && <span className="mx-2 text-gray-400">/</span>}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
