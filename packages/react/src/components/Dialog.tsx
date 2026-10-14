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
    <div
      className={`hf-dialog fixed inset-0 z-50 flex items-center justify-center ${className}`.trim()}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="hf-dialog__backdrop fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onHide}
      />
      <div className="hf-dialog__panel relative z-10 w-full max-w-lg mx-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl overflow-hidden p-6">
        {header && (
          <div className="hf-dialog__header font-bold text-lg text-gray-900 dark:text-gray-100 mb-4">
            {header}
          </div>
        )}
        <div className="hf-dialog__content text-sm text-gray-700 dark:text-gray-300">
          {children}
        </div>
        {footer && <div className="hf-dialog__footer mt-6 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
};

export default Dialog;
