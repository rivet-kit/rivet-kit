import type { BaseInlineMessageProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface InlineMessageProps extends BaseInlineMessageProps {
  id?: string;
  text?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const InlineMessage: Component<InlineMessageProps> = (props) => {
  const severity = () => props.severity || "info";

  return (
    <span
      id={props.id}
      class={`hf-inline-message rk-inline-message hf-inline-message--${severity()} ${props.className || props.class || ""}`.trim()}
      role="alert"
    >
      {props.children ?? props.text}
    </span>
  );
};

export const RkInlineMessage = InlineMessage;
export default InlineMessage;
