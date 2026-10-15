import type { BaseInputTextProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface InputTextProps extends BaseInputTextProps {
  id?: string;
  type?: string;
  value?: string | number;
  placeholder?: string;
  class?: string;
  className?: string;
  onInput?: JSX.EventHandlerUnion<HTMLInputElement, InputEvent>;
  onChange?: JSX.EventHandlerUnion<HTMLInputElement, Event>;
}

export const InputText: Component<InputTextProps> = (props) => {
  const sizeClass = () => (props.size ? `hf-input--${props.size}` : "");
  const invalidClass = () => (props.invalid ? "hf-input--invalid" : "");

  return (
    <input
      type={props.type || "text"}
      id={props.id}
      value={props.value ?? ""}
      placeholder={props.placeholder}
      disabled={props.disabled}
      class={`hf-input ${sizeClass()} ${invalidClass()} ${props.className || props.class || ""}`.trim()}
      onInput={props.onInput}
      onChange={props.onChange}
    />
  );
};

export const RkInputText = InputText;
export default InputText;
