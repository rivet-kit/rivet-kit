import React, { useState, useEffect, useImperativeHandle } from "react";
import type { BaseMenuItem, BaseMenuProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon";

export { Paginator, type PaginatorProps } from "./Paginator";

export type MenuItem = BaseMenuItem;

export interface MenuProps extends BaseMenuProps {
  className?: string;
}

export interface MenuHandle {
  toggle: (event?: React.SyntheticEvent | Event) => void;
  show: (event?: React.SyntheticEvent | Event) => void;
  hide: () => void;
}

const MENU_MIN_WIDTH = 220;

export const Menu = React.forwardRef<MenuHandle, MenuProps>(
  ({ model = [], popup = false, className = "" }, ref) => {
    const [visible, setVisible] = useState(false);
    const [anchorRect, setAnchorRect] = useState({ top: 0, left: 0, width: 0, height: 0 });

    const toggle = (event?: React.SyntheticEvent | Event) => {
      if (event) {
        const target = event.currentTarget as HTMLElement | null;
        if (target && typeof target.getBoundingClientRect === "function") {
          setAnchorRect(target.getBoundingClientRect());
        }
      }
      setVisible((v) => !v);
    };

    const show = (event?: React.SyntheticEvent | Event) => {
      if (event) {
        const target = event.currentTarget as HTMLElement | null;
        if (target && typeof target.getBoundingClientRect === "function") {
          setAnchorRect(target.getBoundingClientRect());
        }
      }
      setVisible(true);
    };

    const hide = () => {
      setVisible(false);
    };

    useImperativeHandle(ref, () => ({ toggle, show, hide }));

    useEffect(() => {
      if (!popup || typeof window === "undefined") return;

      const handleWindowClick = (event: MouseEvent) => {
        const trigger = (event.target as HTMLElement | null)?.closest("[data-hf-menu-trigger]");
        if (trigger) return;
        const container = (event.target as HTMLElement | null)?.closest(".hf-menu-popup");
        if (!container) {
          hide();
        }
      };

      window.addEventListener("click", handleWindowClick);
      return () => {
        window.removeEventListener("click", handleWindowClick);
      };
    }, [popup]);

    const getMenuPosition = (): React.CSSProperties => {
      const viewportWidth = typeof window !== "undefined" ? window.innerWidth : Infinity;
      const maxLeft = viewportWidth - MENU_MIN_WIDTH - 8;
      return {
        top: `${Math.max(anchorRect.top + anchorRect.height + 8, 8)}px`,
        left: `${Math.max(Math.min(anchorRect.left, maxLeft), 8)}px`,
      };
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
      const items = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>(
          '[role="menuitem"]:not([aria-disabled="true"]):not([disabled])',
        ),
      );
      if (items.length === 0) return;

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
      } else if (e.key === "Escape" && popup) {
        e.preventDefault();
        hide();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        (document.activeElement as HTMLElement)?.click();
      }
    };

    if (popup) {
      return (
        <div className={`hf-menu-portal rk-menu-portal ${className}`.trim()}>
          {visible && (
            <div
              className="hf-menu-popup rk-menu-popup"
              role="menu"
              style={getMenuPosition()}
              onKeyDown={handleKeyDown}
            >
              {model.map((item, idx) => {
                if (item.separator) {
                  return <hr key={idx} className="hf-menu-separator rk-menu-separator" />;
                }
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      role="menuitem"
                      tabIndex={0}
                      disabled={item.disabled}
                      className={`hf-menu-item rk-menu-item ${item.disabled ? "hf-menu-item--disabled" : ""}`.trim()}
                      onClick={(e) => {
                        if (item.disabled) return;
                        hide();
                        item.command?.({ originalEvent: e, item });
                      }}
                    >
                      {item.icon && (
                        <span className="hf-menu-item__icon rk-menu-item__icon">
                          <HfIcon name={item.icon} size="1rem" />
                        </span>
                      )}
                      <span className="hf-menu__label rk-menu__label">{item.label}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    return (
      <ul
        role="menu"
        onKeyDown={handleKeyDown}
        className={`hf-menu rk-menu ${className}`.trim()}
      >
        {model.map((item, idx) => {
          if (item.separator) {
            return (
              <li key={idx} role="separator">
                <hr className="hf-menu-separator rk-menu-separator" />
              </li>
            );
          }

          const handleClick = (e: React.MouseEvent) => {
            if (item.disabled) return;
            item.command?.({ originalEvent: e, item });
          };

          const content = (
            <>
              {item.icon && (
                <span className="hf-menu-item__icon rk-menu-item__icon">
                  <HfIcon name={item.icon} size="1rem" />
                </span>
              )}
              <span className="hf-menu__label rk-menu__label">{item.label}</span>
            </>
          );

          return (
            <li
              key={idx}
              role="menuitem"
              tabIndex={item.disabled ? -1 : 0}
              aria-disabled={item.disabled || undefined}
              className={`hf-menu-item rk-menu-item ${item.disabled ? "hf-menu-item--disabled" : ""}`.trim()}
              onClick={handleClick}
            >
              {item.url ? (
                <a href={item.url} className="hf-menu__link rk-menu__link">
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    );
  },
);

Menu.displayName = "Menu";

export default Menu;
