import type { BaseDialogProps } from "@rivet-kit/core";
import {
  lockBodyScroll,
  unlockBodyScroll,
  trapFocus,
  initFocus,
  restoreFocus,
} from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show, createEffect, createUniqueId, onCleanup } from "solid-js";
import { Portal } from "solid-js/web";
import { HfIcon } from "./HfIcon";

export interface DialogProps extends BaseDialogProps<JSX.Element, JSX.Element> {
  id?: string;
  class?: string;
  className?: string;
  onHide?: () => void;
  children?: JSX.Element;
}

/**
 * Modal dialog overlay with focus trapping, scroll locking, Escape dismissal, and optional body portalling.
 */
export const Dialog: Component<DialogProps> = (props) => {
  let panelRef: HTMLDivElement | undefined = undefined;
  let prevActiveElement: HTMLElement | null = null;
  const autoId = createUniqueId();
  const headerId = props.id ? `${props.id}-header` : `dialog-header-${autoId}`;

  const handleClose = () => {
    props.onHide?.();
  };

  createEffect(() => {
    if (props.visible) {
      if (typeof document !== "undefined") {
        prevActiveElement = document.activeElement as HTMLElement | null;
      }
      if (props.blockScroll !== false) {
        lockBodyScroll();
      }
      queueMicrotask(() => {
        if (panelRef) initFocus(panelRef);
      });
      onCleanup(() => {
        if (props.blockScroll !== false) unlockBodyScroll();
        if (prevActiveElement) restoreFocus(prevActiveElement);
      });
    }
  });

  createEffect(() => {
    if (!props.visible || typeof window === "undefined") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && props.closeOnEscape !== false) {
        e.stopPropagation();
        handleClose();
        return;
      }
      if (e.key === "Tab" && panelRef) {
        trapFocus(panelRef, e);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    onCleanup(() => window.removeEventListener("keydown", handleKeyDown));
  });

  const renderDialog = () => (
    <div
      id={props.id}
      class={`hf-dialog rk-dialog ${props.className || props.class || ""}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={props.header ? headerId : undefined}
    >
      <div
        class="hf-dialog__backdrop rk-dialog__backdrop"
        onClick={() => props.dismissableMask !== false && handleClose()}
        role="presentation"
      />
      <div
        class="hf-dialog__panel rk-dialog__panel"
        ref={(el) => {
          panelRef = el;
        }}
        tabIndex={-1}
      >
        <Show when={props.header || props.closable !== false}>
          <div class="hf-dialog__header rk-dialog__header">
            <Show when={typeof props.header === "string"}>
              <h3 id={headerId} class="hf-dialog__title rk-dialog__title">
                {props.header as string}
              </h3>
            </Show>
            <Show when={typeof props.header !== "string" && props.header}>
              <div id={headerId} class="hf-dialog__title rk-dialog__title">
                {props.header}
              </div>
            </Show>
            <Show when={props.closable !== false}>
              <button
                type="button"
                class="hf-dialog__close rk-dialog__close"
                aria-label="Close"
                onClick={handleClose}
              >
                <HfIcon name="close" size={16} />
              </button>
            </Show>
          </div>
        </Show>
        <div class="hf-dialog__content rk-dialog__content">{props.children}</div>
        <Show when={props.footer}>
          <div class="hf-dialog__footer rk-dialog__footer">{props.footer}</div>
        </Show>
      </div>
    </div>
  );

  return (
    <Show when={props.visible}>
      <Show
        when={props.teleport !== false && typeof document !== "undefined"}
        fallback={renderDialog()}
      >
        <Portal>{renderDialog()}</Portal>
      </Show>
    </Show>
  );
};

export const RkDialog = Dialog;
export default Dialog;
