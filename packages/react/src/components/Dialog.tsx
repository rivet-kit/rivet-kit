import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import type { BaseDialogProps } from "@rivet-kit/core";
import {
  lockBodyScroll,
  unlockBodyScroll,
  trapFocus,
  initFocus,
  restoreFocus,
} from "@rivet-kit/core";
import HfIcon from "./HfIcon";

export interface DialogProps extends BaseDialogProps<React.ReactNode, React.ReactNode> {
  id?: string;
  onHide?: () => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({
  id,
  visible = false,
  onHide,
  header,
  footer,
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
  const headerId = id ? `${id}-header` : `dialog-header-${autoId}`;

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

  const dialogContent = (
    <div
      id={id}
      className={`hf-dialog rk-dialog ${className}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={header ? headerId : undefined}
    >
      <div className="hf-dialog__backdrop rk-dialog__backdrop" onClick={handleBackdropClick} />
      <div className="hf-dialog__panel rk-dialog__panel" ref={panelRef} tabIndex={-1}>
        {hasHeader && (
          <div className="hf-dialog__header rk-dialog__header">
            {typeof header === "string" ? (
              <h3 id={headerId} className="hf-dialog__title rk-dialog__title">
                {header}
              </h3>
            ) : header ? (
              <div id={headerId} className="hf-dialog__title rk-dialog__title">
                {header}
              </div>
            ) : (
              <span id={headerId} />
            )}
            {closable && (
              <button
                type="button"
                className="hf-dialog__close rk-dialog__close"
                aria-label="Close"
                onClick={onHide}
              >
                <HfIcon name="close" size={16} />
              </button>
            )}
          </div>
        )}
        <div className="hf-dialog__content rk-dialog__content">{children}</div>
        {footer && <div className="hf-dialog__footer rk-dialog__footer">{footer}</div>}
      </div>
    </div>
  );

  if (portal && typeof document !== "undefined") {
    return createPortal(dialogContent, document.body);
  }

  return dialogContent;
};

export default Dialog;
