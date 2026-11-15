import React from "react";
import type { BaseToolbarProps } from "@rivet-kit/core";

export interface ToolbarProps extends React.HTMLAttributes<HTMLDivElement>, BaseToolbarProps {
  start?: React.ReactNode;
  center?: React.ReactNode;
  end?: React.ReactNode;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  start,
  center,
  end,
  className = "",
  children,
  ...rest
}) => {
  return (
    <div
      className={`hf-toolbar rk-toolbar ${className}`.trim()}
      role="toolbar"
      {...rest}
    >
      <div className="hf-toolbar__start rk-toolbar__start">{start}</div>
      {center && <div className="hf-toolbar__center rk-toolbar__center">{center}</div>}
      <div className="hf-toolbar__end rk-toolbar__end">{end ?? children}</div>
    </div>
  );
};

export default Toolbar;
