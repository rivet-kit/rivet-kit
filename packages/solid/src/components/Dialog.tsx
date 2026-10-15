import type { BaseDialogProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface DialogProps extends BaseDialogProps<JSX.Element, JSX.Element> {
  id?: string;
  class?: string;
  className?: string;
  onHide?: () => void;
  children?: JSX.Element;
}

export const Dialog: Component<DialogProps> = (props) => {
  const handleClose = () => {
    props.onHide?.();
  };

  return (
    <Show when={props.visible}>
      <div
        id={props.id}
        class={`hf-dialog ${props.className || props.class || ""}`.trim()}
        role="dialog"
        aria-modal="true"
      >
        <div
          class="hf-dialog__backdrop"
          onClick={handleClose}
          onKeyDown={(e) => e.key === "Escape" && handleClose()}
          role="button"
          tabIndex={-1}
        />
        <div class="hf-dialog__panel">
          <Show when={props.header || props.closable !== false}>
            <div class="hf-dialog__header">
              <Show when={typeof props.header === "string"}>
                <h3 class="hf-dialog__title">{props.header as string}</h3>
              </Show>
              <Show when={typeof props.header !== "string" && props.header}>
                {props.header}
              </Show>
              <Show when={props.closable !== false}>
                <button
                  type="button"
                  class="hf-dialog__close"
                  aria-label="Close"
                  onClick={handleClose}
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </Show>
            </div>
          </Show>
          <div class="hf-dialog__content">{props.children}</div>
          <Show when={props.footer}>
            <div class="hf-dialog__footer">{props.footer}</div>
          </Show>
        </div>
      </div>
    </Show>
  );
};

export const RkDialog = Dialog;
export default Dialog;
