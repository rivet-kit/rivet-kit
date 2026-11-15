import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import type { BaseDrawerProps } from "@rivet-kit/core";
import {
  lockBodyScroll,
  unlockBodyScroll,
  trapFocus,
  initFocus,
  restoreFocus,
} from "@rivet-kit/core";
import HfIcon from "./HfIcon";

export interface DrawerProps extends BaseDrawerProps<React.ReactNode> {
  id?: string;
  closable?: boolean;
  onHide?: () => void;
  header?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({
  id,
  visible = false,
  onHide,
  position = "bottom",
  header,
  closable = true,
  className = "",
  dismissableMask = true,
  closeOnEscape = true,
  blockScroll = true,
  portal = true,
  children,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const prevActiveElementRef = useRef<HTMLElement | null>(null);
  const autoId = useId();
  const headerId = id ? `${id}-header` : `drawer-header-${autoId}`;

  // Focus trap initiation & focus restoration
  useEffect(() => {
    if (visible) {
      if (typeof document !== "undefined") {
        prevActiveElementRef.current = document.activeElement as HTMLElement | null;
      }
      const timer = setTimeout(() => {
        if (panelRef.current) {
          initFocus(panelRef.current);
        }
      }, 0);
      return () => clearTimeout(timer);
    } else if (prevActiveElementRef.current) {
      restoreFocus(prevActiveElementRef.current);
      prevActiveElementRef.current = null;
    }
  }, [visible]);

  // Restore focus on unmount
  useEffect(() => {
    return () => {
      if (prevActiveElementRef.current) {
        restoreFocus(prevActiveElementRef.current);
      }
    };
  }, []);

  // Ref-counted body scroll lock
  useEffect(() => {
    if (!visible || !blockScroll) return;
    lockBodyScroll();
    return () => {
      unlockBodyScroll();
    };
  }, [visible, blockScroll]);

  // Escape key & Tab key focus trapping
  useEffect(() => {
    if (!visible || typeof document === "undefined") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && closeOnEscape) {
        e.stopPropagation();
        onHide?.();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        trapFocus(panelRef.current, e);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, closeOnEscape, onHide]);

  if (!visible) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (dismissableMask) {
      e.stopPropagation();
      onHide?.();
    }
  };

  const hasHeader = Boolean(header);

  const drawerContent = (
    <div
      id={id}
      className={`hf-drawer rk-drawer hf-drawer--${position} ${className}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={header ? headerId : undefined}
    >
      <div className="hf-drawer__backdrop rk-drawer__backdrop" onClick={handleBackdropClick} />
      <div className="hf-drawer__panel rk-drawer__panel" ref={panelRef} tabIndex={-1}>
        {hasHeader && (
          <div className="hf-drawer__header rk-drawer__header">
            {typeof header === "string" ? (
              <span id={headerId} className="hf-drawer__title rk-drawer__title">
                {header}
              </span>
            ) : header ? (
              <div id={headerId} className="hf-drawer__title rk-drawer__title">
                {header}
              </div>
            ) : (
              <span id={headerId} />
            )}
            {closable && (
              <button
                type="button"
                className="hf-drawer__close rk-drawer__close"
                aria-label="Close"
                onClick={onHide}
              >
                <HfIcon name="close" size={16} />
              </button>
            )}
          </div>
        )}
        <div className="hf-drawer__content rk-drawer__content">{children}</div>
      </div>
    </div>
  );

  if (portal && typeof document !== "undefined") {
    return createPortal(drawerContent, document.body);
  }

  return drawerContent;
};

export default Drawer;
