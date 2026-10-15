import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { BaseDialogProps } from "@rivet-kit/core";

export interface DialogProps extends BaseDialogProps<React.ReactNode, React.ReactNode> {
  onHide?: () => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({
  visible = false,
  onHide,
  header,
  footer,
  className = "",
  dismissableMask = true,
  closeOnEscape = true,
  blockScroll = true,
  portal = true,
  children,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const prevActiveElementRef = useRef<HTMLElement | null>(null);

  // Focus trap initiation & focus restoration
  useEffect(() => {
    if (visible) {
      if (typeof document !== "undefined") {
        prevActiveElementRef.current = document.activeElement as HTMLElement | null;
      }
      const timer = setTimeout(() => {
        const panel = panelRef.current;
        if (panel) {
          const focusables = panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );
          if (focusables.length > 0) {
            focusables[0].focus();
          } else {
            panel.focus();
          }
        }
      }, 0);
      return () => clearTimeout(timer);
    } else if (prevActiveElementRef.current) {
      prevActiveElementRef.current.focus?.();
      prevActiveElementRef.current = null;
    }
  }, [visible]);

  // Restore focus on unmount
  useEffect(() => {
    return () => {
      if (prevActiveElementRef.current) {
        prevActiveElementRef.current.focus?.();
      }
    };
  }, []);

  // Body scroll lock
  useEffect(() => {
    if (!visible || !blockScroll || typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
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
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !panelRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !panelRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }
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

  const dialogContent = (
    <div className={`hf-dialog rk-dialog ${className}`.trim()} role="dialog" aria-modal="true">
      <div className="hf-dialog__backdrop" onClick={handleBackdropClick} />
      <div className="hf-dialog__panel" ref={panelRef} tabIndex={-1}>
        {header && <div className="hf-dialog__header">{header}</div>}
        <div className="hf-dialog__content">{children}</div>
        {footer && <div className="hf-dialog__footer">{footer}</div>}
      </div>
    </div>
  );

  if (portal && typeof document !== "undefined") {
    return createPortal(dialogContent, document.body);
  }

  return dialogContent;
};

export default Dialog;
