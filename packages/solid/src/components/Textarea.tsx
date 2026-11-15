import type { BaseTextareaProps } from "@rivet-kit/core";
import type { Component } from "solid-js";

export interface TextareaProps extends BaseTextareaProps {
  id?: string;
  name?: string;
  value?: string;
  invalid?: boolean;
  size?: "sm" | "md" | "lg" | "small" | "large";
  onInput?: (e: InputEvent & { currentTarget: HTMLTextAreaElement; target: Element }) => void;
  onChange?: (e: Event & { currentTarget: HTMLTextAreaElement; target: Element }) => void;
  class?: string;
  className?: string;
}

export const Textarea: Component<TextareaProps> = (props) => {
  const sizeClass = () => {
    if (props.size === "sm" || props.size === "small") return "hf-input--sm";
    if (props.size === "lg" || props.size === "large") return "hf-input--lg";
    return "";
  };

  return (
    <textarea
      id={props.id}
      name={props.name}
      rows={props.rows ?? 3}
      cols={props.cols}
      value={props.value ?? ""}
      placeholder={props.placeholder}
      disabled={props.disabled}
      onInput={props.onInput}
      onChange={props.onChange}
      class={`hf-input hf-textarea rk-textarea ${sizeClass()} ${props.invalid ? "hf-input--invalid" : ""} ${props.className || props.class || ""}`.trim()}
    />
  );
};

export const RkTextarea = Textarea;
export default Textarea;
