import type { BasePasswordProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { Show, createSignal } from "solid-js";
import { HfIcon } from "./HfIcon";

export interface PasswordProps extends BasePasswordProps {
  id?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  onInput?: (e: InputEvent & { currentTarget: HTMLInputElement; target: Element }) => void;
  onChange?: (e: Event & { currentTarget: HTMLInputElement; target: Element }) => void;
  class?: string;
  className?: string;
}

export const Password: Component<PasswordProps> = (props) => {
  const [visible, setVisible] = createSignal(false);
  const toggleMask = () => props.toggleMask !== false;

  return (
    <div
      id={props.id}
      class={`hf-password rk-password ${props.className || props.class || ""}`.trim()}
    >
      <input
        type={visible() ? "text" : "password"}
        name={props.name}
        value={props.value ?? ""}
        placeholder={props.placeholder}
        disabled={props.disabled}
        onInput={props.onInput}
        onChange={props.onChange}
        class="hf-input hf-password__input"
      />
      <Show when={toggleMask()}>
        <button
          type="button"
          tabIndex={-1}
          disabled={props.disabled}
          aria-label={visible() ? "Hide password" : "Show password"}
          class="hf-password__toggle"
          onClick={() => setVisible((prev) => !prev)}
        >
          <HfIcon name={visible() ? "eye" : "lock"} size={16} />
        </button>
      </Show>
    </div>
  );
};

export const RkPassword = Password;
export default Password;
