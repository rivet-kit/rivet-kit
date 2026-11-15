import React, { useState } from "react";
import type { BasePanelProps } from "@rivet-kit/core";

export interface PanelProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "header">,
    BasePanelProps<React.ReactNode> {
  header?: React.ReactNode;
  onToggle?: (collapsed: boolean) => void;
}

export const Panel: React.FC<PanelProps> = ({
  header,
  toggleable = false,
  collapsed: controlledCollapsed,
  onToggle,
  className = "",
  children,
  ...rest
}) => {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const isCollapsed = controlledCollapsed ?? internalCollapsed;

  const handleToggle = () => {
    if (!toggleable) return;
    const next = !isCollapsed;
    setInternalCollapsed(next);
    onToggle?.(next);
  };

  return (
    <div
      className={`hf-panel rk-panel ${toggleable ? "hf-panel--toggleable" : ""} ${className}`.trim()}
      {...rest}
    >
      {header && (
        <div
          className="hf-panel__header"
          onClick={handleToggle}
        >
          <div>{header}</div>
          {toggleable && <span className="hf-panel__toggle">{isCollapsed ? "▼" : "▲"}</span>}
        </div>
      )}
      {!isCollapsed && <div className="hf-panel__content">{children}</div>}
    </div>
  );
};

export default Panel;
