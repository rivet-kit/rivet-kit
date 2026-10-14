import React from "react";
import type { BaseDrawerProps } from "@rivet-kit/core";

export interface DrawerProps extends BaseDrawerProps<React.ReactNode> {
  onHide?: () => void;
  header?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({
  visible = false,
  onHide,
  position = "bottom",
  header,
  className = "",
  children,
}) => {
  if (!visible) return null;

  return (
    <div
      className={`hf-drawer hf-drawer--${position} ${className}`.trim()}
      role="dialog"
      aria-modal="true"
    >
      <div className="hf-drawer__backdrop" onClick={onHide} />
      <div className="hf-drawer__panel">
        {header && <div className="hf-drawer__header">{header}</div>}
        <div className="hf-drawer__content">{children}</div>
      </div>
    </div>
  );
};

export default Drawer;
