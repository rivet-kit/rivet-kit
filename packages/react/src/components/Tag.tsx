import React from "react";
import type { BaseTagProps } from "@rivet-kit/core";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement>, BaseTagProps {}

export const Tag: React.FC<TagProps> = ({
  value = "",
  severity = "info",
  rounded = false,
  className = "",
  children,
  ...rest
}) => {
  const classNames = ["hf-tag", `hf-tag--${severity}`, rounded ? "hf-tag--rounded" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classNames} {...rest}>
      {children ?? value}
    </span>
  );
};

export default Tag;
