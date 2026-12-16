<script lang="ts">
  /**
   * Modal dialog overlay with focus trapping, scroll locking, Escape dismissal, and optional body portalling.
   */
  import type { BaseDialogProps } from "@rivet-kit/core";
  import { lockBodyScroll, unlockBodyScroll, trapFocus, initFocus, restoreFocus } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import { portal } from "../utils/portal";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends BaseDialogProps<Snippet | string, Snippet | string> {
    class?: string;
    id?: string;
    onhide?: () => void;
    children?: Snippet;
  }

  let {
    visible = $bindable(false),
    header,
    closable = true,
    blockScroll = true,
    closeOnEscape = true,
    dismissableMask = true,
    teleport = true,
    class: className = "",
    id,
    onhide,
    children,
    footer,
    ...restProps
  }: Props = $props();

  let panelEl: HTMLElement | null = $state(null);
  let prevActiveElement: HTMLElement | null = null;
  const uid = $props.id();
  const fallbackHeaderId = `dialog-header-${uid}`;
  const headerId = $derived(id ? `${id}-header` : fallbackHeaderId);

  function close() {
    visible = false;
    onhide?.();
  }

  $effect(() => {
    if (visible) {
      if (typeof document !== "undefined") {
        prevActiveElement = document.activeElement as HTMLElement | null;
      }
      if (blockScroll) {
        lockBodyScroll();
      }
      queueMicrotask(() => {
        if (panelEl) initFocus(panelEl);
      });
      return () => {
        if (blockScroll) unlockBodyScroll();
        if (prevActiveElement) restoreFocus(prevActiveElement);
      };
    }
  });

  function handleKeydown(e: KeyboardEvent) {
    if (!visible) return;
    if (e.key === "Escape" && closeOnEscape) {
      e.stopPropagation();
      close();
      return;
    }
    if (e.key === "Tab" && panelEl) {
      trapFocus(panelEl, e);
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if visible}
  <div
    {id}
    use:portal={teleport}
    class={`hf-dialog rk-dialog ${className}`.trim()}
    role="dialog"
    aria-modal="true"
    aria-labelledby={header ? headerId : undefined}
    {...restProps}
  >
    <div
      class="hf-dialog__backdrop rk-dialog__backdrop"
      onclick={() => dismissableMask && close()}
      role="presentation"
    ></div>
    <div class="hf-dialog__panel rk-dialog__panel" bind:this={panelEl} tabindex="-1">
      {#if header || closable}
        <div class="hf-dialog__header rk-dialog__header">
          {#if typeof header === "string"}
            <h3 id={headerId} class="hf-dialog__title rk-dialog__title">{header}</h3>
          {:else if header}
            <div id={headerId} class="hf-dialog__title rk-dialog__title">
              {@render header()}
            </div>
          {:else}
            <span id={headerId}></span>
          {/if}
          {#if closable}
            <button
              type="button"
              class="hf-dialog__close rk-dialog__close"
              aria-label="Close"
              onclick={close}
            >
              <HfIcon name="close" size={16} />
            </button>
          {/if}
        </div>
      {/if}
      <div class="hf-dialog__content rk-dialog__content">
        {#if children}
          {@render children()}
        {/if}
      </div>
      {#if footer}
        <div class="hf-dialog__footer rk-dialog__footer">
          {#if typeof footer === "string"}
            {footer}
          {:else}
            {@render footer()}
          {/if}
        </div>
      {/if}
    </div>
  </div>
{/if}
