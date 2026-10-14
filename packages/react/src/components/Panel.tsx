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
      className={`rk-panel p-panel border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden ${className}`.trim()}
      {...rest}
    >
      {header && (
        <div
          className={`p-panel-header flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800 font-semibold text-sm ${toggleable ? "cursor-pointer select-none" : ""}`}
          onClick={handleToggle}
        >
          <div>{header}</div>
          {toggleable && <span className="text-xs text-gray-500">{isCollapsed ? "▼" : "▲"}</span>}
        </div>
      )}
      {!isCollapsed && <div className="p-panel-content p-4 text-sm">{children}</div>}
    </div>
  );
};

export default Panel;
