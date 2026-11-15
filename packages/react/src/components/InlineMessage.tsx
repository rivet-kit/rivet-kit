import React from "react";
import type { BaseInlineMessageProps } from "@rivet-kit/core";

export interface InlineMessageProps
  extends React.HTMLAttributes<HTMLDivElement>, BaseInlineMessageProps {}

export const InlineMessage: React.FC<InlineMessageProps> = ({
  severity = "info",
  className = "",
  children,
  ...rest
}) => {
  return (
    <span
      className={`hf-inline-message rk-inline-message hf-inline-message--${severity} ${className}`.trim()}
      role="alert"
      {...rest}
    >
      {children}
    </span>
  );
};

export default InlineMessage;
