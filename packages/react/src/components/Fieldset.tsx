import React, { useState } from "react";
import type { BaseFieldsetProps } from "@rivet-kit/core";

export interface FieldsetProps
  extends
    Omit<React.HTMLAttributes<HTMLFieldSetElement>, "onToggle" | "legend">,
    BaseFieldsetProps<React.ReactNode> {
  legend?: React.ReactNode;
  onToggle?: (collapsed: boolean) => void;
}

export const Fieldset: React.FC<FieldsetProps> = ({
  legend,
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
    <fieldset
      className={`rk-fieldset p-fieldset border border-gray-200 dark:border-gray-700 rounded-xl px-4 pb-4 pt-1 ${className}`.trim()}
      {...rest}
    >
      {legend && (
        <legend
          className={`px-2 font-semibold text-sm ${toggleable ? "cursor-pointer select-none" : ""}`}
          onClick={handleToggle}
        >
          {legend}
          {toggleable && (
            <span className="ml-2 text-xs text-gray-500">{isCollapsed ? "▼" : "▲"}</span>
          )}
        </legend>
      )}
      {!isCollapsed && <div className="p-fieldset-content pt-2 text-sm">{children}</div>}
    </fieldset>
  );
};

export default Fieldset;
