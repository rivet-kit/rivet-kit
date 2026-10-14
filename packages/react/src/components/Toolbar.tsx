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
      className={`rk-toolbar p-toolbar flex items-center justify-between gap-3 p-3 bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-xl ${className}`.trim()}
      role="toolbar"
      {...rest}
    >
      <div className="p-toolbar-start flex items-center gap-2">{start}</div>
      {center && <div className="p-toolbar-center flex items-center gap-2">{center}</div>}
      <div className="p-toolbar-end flex items-center gap-2">{end ?? children}</div>
    </div>
  );
};

export default Toolbar;
