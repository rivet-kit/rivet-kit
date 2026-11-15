import type { BaseToastProps, ToastMessage, ToastSeverity } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { For, Show } from "solid-js";

export type { ToastMessage, ToastSeverity };

export interface ToastProps extends BaseToastProps {
  id?: string;
  messages?: ToastMessage[];
  onClose?: (id: number) => void;
  class?: string;
  className?: string;
}

export const Toast: Component<ToastProps> = (props) => {
  const position = () => props.position || "top-right";
  const items = () => props.messages || [];

  return (
    <Show when={items().length > 0}>
      <div
        id={props.id}
        class={`hf-toast-container hf-toast-container--${position()} ${props.className || props.class || ""}`.trim()}
        aria-live="polite"
        aria-atomic="true"
      >
        <For each={items()}>
          {(msg) => (
            <div
              class={`hf-toast-item hf-toast hf-toast-item--${msg.severity}`}
              role="alert"
            >
              <div class="hf-toast-content">
                <Show when={msg.summary}>
                  <div class="hf-toast-title">{msg.summary}</div>
                </Show>
                <Show when={msg.detail}>
                  <div class="hf-toast-detail">{msg.detail}</div>
                </Show>
              </div>
              <button
                type="button"
                aria-label="Close"
                class="hf-toast-close"
                onClick={() => props.onClose?.(msg.id)}
              >
                ×
              </button>
            </div>
          )}
        </For>
      </div>
    </Show>
  );
};

export const RkToast = Toast;
export default Toast;
