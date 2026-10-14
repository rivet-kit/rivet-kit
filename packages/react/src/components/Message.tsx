import React from "react";
import type { BaseMessageProps, BaseInlineMessageProps } from "@rivet-kit/core";

export interface MessageProps extends React.HTMLAttributes<HTMLDivElement>, BaseMessageProps {}
export interface InlineMessageProps
  extends React.HTMLAttributes<HTMLDivElement>, BaseInlineMessageProps {}

export const Message: React.FC<MessageProps> = ({
  severity = "info",
  className = "",
  children,
  ...rest
}) => {
  return (
    <div
      className={`hf-message hf-message--${severity} ${className}`.trim()}
      role="alert"
      {...rest}
    >
      {children}
    </div>
  );
};

export const InlineMessage: React.FC<MessageProps> = ({
  severity = "info",
  className = "",
  children,
  ...rest
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-md ${
        severity === "error" || severity === "danger"
          ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300"
          : severity === "warn"
            ? "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
            : severity === "success"
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
      } ${className}`.trim()}
      role="alert"
      {...rest}
    >
      {children}
    </span>
  );
};

export default Message;
