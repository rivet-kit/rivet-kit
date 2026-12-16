import type { BaseToastProps, ToastMessage, ToastSeverity } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { createSignal, For, onCleanup, onMount, Show } from "solid-js";
import { toastStore } from "../toastStore";

export type { ToastMessage, ToastSeverity };

export interface ToastProps extends BaseToastProps {
  id?: string;
  messages?: ToastMessage[];
  onClose?: (id: number) => void;
  class?: string;
  className?: string;
}

/**
 * Notification toast viewport connected to `toastStore` with hover pause/resume and manual dismissal.
 */
export const Toast: Component<ToastProps> = (props) => {
  const position = () => props.position || "top-right";
  const [storeMessages, setStoreMessages] = createSignal<ToastMessage[]>(toastStore.getMessages());

  onMount(() => {
    const unsubscribe = toastStore.subscribe((next) => {
      setStoreMessages(next);
    });
    onCleanup(unsubscribe);
  });

  const items = () => props.messages ?? storeMessages();

  const handleRemove = (id: number) => {
    if (props.messages === undefined) {
      toastStore.remove(id);
    }
    props.onClose?.(id);
  };

  return (
    <Show when={items().length > 0}>
      <div
        id={props.id}
        class={`hf-toast-container rk-toast-container hf-toast-container--${position()} ${props.className || props.class || ""}`.trim()}
        aria-live="polite"
        aria-atomic="true"
      >
        <For each={items()}>
          {(msg) => (
            <div
              class={`hf-toast-item hf-toast rk-toast-item hf-toast-item--${msg.severity}`}
              role="alert"
              onMouseEnter={() => toastStore.pause(msg.id)}
              onMouseLeave={() => toastStore.resume(msg.id)}
            >
              <div class="hf-toast-content rk-toast-content">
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
                onClick={() => handleRemove(msg.id)}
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
