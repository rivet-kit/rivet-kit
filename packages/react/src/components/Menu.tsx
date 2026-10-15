import React from "react";
import type { BaseMenuItem, BaseMenuProps } from "@rivet-kit/core";

export { Paginator, type PaginatorProps } from "./Paginator";

export type MenuItem = BaseMenuItem;

export interface MenuProps extends BaseMenuProps {
  className?: string;
}

export const Menu: React.FC<MenuProps> = ({ model = [], className = "" }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([aria-disabled="true"])',
      ),
    );
    const target = (e.target as HTMLElement | null)?.closest(
      '[role="menuitem"]',
    ) as HTMLElement | null;
    const activeIdx = target
      ? items.indexOf(target)
      : items.indexOf(document.activeElement as HTMLElement);
    if (activeIdx === -1) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = items[(activeIdx + 1) % items.length];
      next?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = items[(activeIdx - 1 + items.length) % items.length];
      prev?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      (document.activeElement as HTMLElement)?.click();
    }
  };

  return (
    <div
      role="menu"
      onKeyDown={handleKeyDown}
      className={`hf-menu border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-xl p-1.5 shadow-md min-w-[180px] ${className}`.trim()}
    >
      {model.map((item, idx) => {
        if (item.separator) {
          return <hr key={idx} className="my-1 border-t border-gray-100 dark:border-gray-800" />;
        }

        const handleClick = (e: React.MouseEvent) => {
          item.command?.({ originalEvent: e, item });
        };

        const content = (
          <div
            role="menuitem"
            tabIndex={0}
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors outline-none focus:bg-gray-100 dark:focus:bg-gray-800"
            onClick={handleClick}
          >
            {item.icon && <i className={item.icon} />}
            <span>{item.label}</span>
          </div>
        );

        return item.url ? (
          <a key={idx} href={item.url} className="no-underline block">
            {content}
          </a>
        ) : (
          <div key={idx}>{content}</div>
        );
      })}
    </div>
  );
};

export default Menu;
