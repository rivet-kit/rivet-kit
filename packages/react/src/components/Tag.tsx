import React from "react";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  value?: string;
  severity?: "success" | "info" | "warn" | "danger" | "secondary";
  rounded?: boolean;
}

export const Tag: React.FC<TagProps> = ({
  value = "",
  severity = "info",
  rounded = false,
  className = "",
  children,
  ...rest
}) => {
  const classNames = ["hf-tag", `hf-tag--${severity}`, rounded ? "rounded-full" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classNames} {...rest}>
      {children ?? value}
    </span>
  );
};

export default Tag;
