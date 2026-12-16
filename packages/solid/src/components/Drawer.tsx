import type { BaseDrawerProps } from "@rivet-kit/core";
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

export interface DrawerProps extends BaseDrawerProps<JSX.Element> {
  id?: string;
  closable?: boolean;
  class?: string;
  className?: string;
  onHide?: () => void;
  children?: JSX.Element;
}

/**
 * Slide-out drawer overlay anchored to any viewport edge with focus trapping, scroll locking, and body portalling.
 */
export const Drawer: Component<DrawerProps> = (props) => {
  let panelRef: HTMLDivElement | undefined = undefined;
  let prevActiveElement: HTMLElement | null = null;
  const autoId = createUniqueId();
  const headerId = props.id ? `${props.id}-header` : `drawer-header-${autoId}`;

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

  const position = () => props.position || "bottom";

  const renderDrawer = () => (
    <div
      id={props.id}
      class={`hf-drawer rk-drawer hf-drawer--${position()} ${props.className || props.class || ""}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={props.header ? headerId : undefined}
    >
      <div
        class="hf-drawer__backdrop rk-drawer__backdrop"
        onClick={() => props.dismissableMask !== false && handleClose()}
        role="presentation"
      />
      <div
        class="hf-drawer__panel rk-drawer__panel"
        ref={(el) => {
          panelRef = el;
        }}
        tabIndex={-1}
      >
        <Show when={props.header || props.closable !== false}>
          <div class="hf-drawer__header rk-drawer__header">
            <Show when={typeof props.header === "string"}>
              <span id={headerId} class="hf-drawer__title rk-drawer__title">
                {props.header as string}
              </span>
            </Show>
            <Show when={typeof props.header !== "string" && props.header}>
              <div id={headerId} class="hf-drawer__title rk-drawer__title">
                {props.header}
              </div>
            </Show>
            <Show when={props.closable !== false}>
              <button
                type="button"
                class="hf-drawer__close rk-drawer__close"
                aria-label="Close"
                onClick={handleClose}
              >
                <HfIcon name="close" size={16} />
              </button>
            </Show>
          </div>
        </Show>
        <div class="hf-drawer__content rk-drawer__content">{props.children}</div>
      </div>
    </div>
  );

  return (
    <Show when={props.visible}>
      <Show
        when={props.teleport !== false && typeof document !== "undefined"}
        fallback={renderDrawer()}
      >
        <Portal>{renderDrawer()}</Portal>
      </Show>
    </Show>
  );
};

export const RkDrawer = Drawer;
export default Drawer;
