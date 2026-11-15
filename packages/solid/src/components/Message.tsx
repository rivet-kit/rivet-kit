import type { BaseMessageProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface MessageProps extends BaseMessageProps {
  id?: string;
  text?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Message: Component<MessageProps> = (props) => {
  const severity = () => props.severity || "info";

  return (
    <div
      id={props.id}
      class={`hf-message rk-message hf-message--${severity()} ${props.className || props.class || ""}`.trim()}
      role="alert"
    >
      {props.children ?? props.text}
    </div>
  );
};

export const RkMessage = Message;
export default Message;
