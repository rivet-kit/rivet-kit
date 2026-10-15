import React from "react";
import type { BaseMessageProps } from "@rivet-kit/core";

export { InlineMessage, type InlineMessageProps } from "./InlineMessage";

export interface MessageProps extends React.HTMLAttributes<HTMLDivElement>, BaseMessageProps {}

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

export default Message;
