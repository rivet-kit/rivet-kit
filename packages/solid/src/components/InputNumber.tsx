import type { BaseInputNumberProps } from "@rivet-kit/core";
import type { Component } from "solid-js";

export interface InputNumberProps extends BaseInputNumberProps {
  id?: string;
  name?: string;
  value?: number;
  onChange?: (value: number | undefined) => void;
  class?: string;
  className?: string;
}

export const InputNumber: Component<InputNumberProps> = (props) => {
  const handleInput = (e: Event) => {
    const raw = (e.target as HTMLInputElement).value;
    if (raw === "") {
      props.onChange?.(undefined);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      props.onChange?.(parsed);
    }
  };

  return (
    <input
      id={props.id}
      name={props.name}
      type="number"
      value={props.value ?? ""}
      min={props.min}
      max={props.max}
      step={props.step ?? 1}
      disabled={props.disabled}
      placeholder={props.placeholder}
      onInput={handleInput}
      onChange={handleInput}
      class={`hf-input hf-input--number ${props.className || props.class || ""}`.trim()}
    />
  );
};

export const RkInputNumber = InputNumber;
export default InputNumber;
