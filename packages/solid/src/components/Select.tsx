import type { BaseSelectOption as SelectOption, BaseSelectProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { For, Show } from "solid-js";

export type { SelectOption };

export interface SelectProps extends BaseSelectProps {
  id?: string;
  name?: string;
  value?: string | number;
  invalid?: boolean;
  onChange?: (value: string) => void;
  class?: string;
  className?: string;
}

export const Select: Component<SelectProps> = (props) => {
  const resolveValue = (opt: unknown): string => {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return props.optionValue
        ? String(rec[props.optionValue] ?? "")
        : String(rec.value ?? rec.label ?? "");
    }
    return String(opt ?? "");
  };

  const resolveLabel = (opt: unknown): string => {
    if (typeof opt === "object" && opt !== null) {
      const rec = opt as Record<string, unknown>;
      return props.optionLabel
        ? String(rec[props.optionLabel] ?? "")
        : String(rec.label ?? rec.value ?? "");
    }
    return String(opt ?? "");
  };

  const sizeClass = () => {
    if (props.size === "sm" || props.size === "small") return "hf-input--sm";
    if (props.size === "lg" || props.size === "large") return "hf-input--lg";
    return "";
  };

  return (
    <select
      id={props.id}
      name={props.name}
      value={props.value ?? ""}
      disabled={props.disabled}
      onChange={(e) => props.onChange?.((e.target as HTMLSelectElement).value)}
      class={`hf-select rk-select hf-input ${sizeClass()} ${props.invalid ? "hf-input--invalid" : ""} ${props.className || props.class || ""}`.trim()}
    >
      <Show when={props.placeholder}>
        <option value="" disabled>
          {props.placeholder}
        </option>
      </Show>
      <For each={props.options || []}>
        {(opt) => {
          const val = () => resolveValue(opt);
          const label = () => resolveLabel(opt);
          return <option value={val()}>{label()}</option>;
        }}
      </For>
    </select>
  );
};

export const RkSelect = Select;
export default Select;
