import React from "react";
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
  children,
}) => {
  if (!visible) return null;

  return (
    <div className={`hf-dialog rk-dialog ${className}`.trim()} role="dialog" aria-modal="true">
      <div className="hf-dialog__backdrop" onClick={onHide} />
      <div className="hf-dialog__panel">
        {header && <div className="hf-dialog__header">{header}</div>}
        <div className="hf-dialog__content">{children}</div>
        {footer && <div className="hf-dialog__footer">{footer}</div>}
      </div>
    </div>
  );
};

export default Dialog;
