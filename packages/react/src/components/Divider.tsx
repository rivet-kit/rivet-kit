import React from "react";

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  layout?: "horizontal" | "vertical";
  type?: "solid" | "dashed" | "dotted";
  align?: "left" | "center" | "right";
}

export const Divider: React.FC<DividerProps> = ({
  layout = "horizontal",
  type = "solid",
  align = "left",
  className = "",
  children,
  ...rest
}) => {
  const classNames = [
    "rk-divider p-divider flex items-center my-4",
    layout === "vertical" ? "flex-col mx-4 my-0 min-h-full border-l" : "w-full border-t",
    type === "dashed" ? "border-dashed" : type === "dotted" ? "border-dotted" : "border-solid",
    "border-gray-200 dark:border-gray-700",
    align === "center" ? "justify-center" : align === "right" ? "justify-end" : "justify-start",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames} role="separator" {...rest}>
      {children && (
        <div className="bg-white dark:bg-gray-900 px-2 text-xs text-gray-500">{children}</div>
      )}
    </div>
  );
};

export default Divider;
