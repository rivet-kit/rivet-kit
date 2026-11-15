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
      className={`hf-fieldset rk-fieldset ${toggleable ? "hf-fieldset--toggleable" : ""} ${className}`.trim()}
      {...rest}
    >
      {legend && (
        <legend
          className="hf-fieldset__legend"
          onClick={handleToggle}
        >
          {legend}
          {toggleable && (
            <span className="hf-fieldset__toggle">{isCollapsed ? "▼" : "▲"}</span>
          )}
        </legend>
      )}
      {!isCollapsed && <div className="hf-fieldset__content">{children}</div>}
    </fieldset>
  );
};

export default Fieldset;
