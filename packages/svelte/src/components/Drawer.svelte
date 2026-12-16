<script lang="ts">
  /**
   * Slide-out drawer overlay anchored to any viewport edge with focus trapping, scroll locking, and body portalling.
   */
  import type { BaseDrawerProps } from "@rivet-kit/core";
  import { lockBodyScroll, unlockBodyScroll, trapFocus, initFocus, restoreFocus } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import { portal } from "../utils/portal";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends BaseDrawerProps<Snippet | string> {
    class?: string;
    id?: string;
    closable?: boolean;
    onhide?: () => void;
    children?: Snippet;
  }

  let {
    visible = $bindable(false),
    position = "bottom",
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
    ...restProps
  }: Props = $props();

  let panelEl: HTMLElement | null = $state(null);
  let prevActiveElement: HTMLElement | null = null;
  const uid = $props.id();
  const fallbackHeaderId = `drawer-header-${uid}`;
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
    class={`hf-drawer rk-drawer hf-drawer--${position} ${className}`.trim()}
    role="dialog"
    aria-modal="true"
    aria-labelledby={header ? headerId : undefined}
    {...restProps}
  >
    <div
      class="hf-drawer__backdrop rk-drawer__backdrop"
      onclick={() => dismissableMask && close()}
      role="presentation"
    ></div>
    <div class="hf-drawer__panel rk-drawer__panel" bind:this={panelEl} tabindex="-1">
      {#if header || closable}
        <div class="hf-drawer__header rk-drawer__header">
          {#if typeof header === "string"}
            <span id={headerId} class="hf-drawer__title rk-drawer__title">{header}</span>
          {:else if header}
            <div id={headerId} class="hf-drawer__title rk-drawer__title">
              {@render header()}
            </div>
          {:else}
            <span id={headerId}></span>
          {/if}
          {#if closable}
            <button
              type="button"
              class="hf-drawer__close rk-drawer__close"
              aria-label="Close"
              onclick={close}
            >
              <HfIcon name="close" size={16} />
            </button>
          {/if}
        </div>
      {/if}
      <div class="hf-drawer__content rk-drawer__content">
        {#if children}
          {@render children()}
        {/if}
      </div>
    </div>
  </div>
{/if}
