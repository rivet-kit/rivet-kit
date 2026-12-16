<script lang="ts">
  /**
   * Notification toast viewport connected to `toastStore` with hover pause/resume and manual dismissal.
   */
  import type { BaseToastProps, ToastMessage } from "@rivet-kit/core";
  import { toastStore } from "../toastStore";

  interface Props extends BaseToastProps {
    messages?: ToastMessage[];
    onclose?: (id: number) => void;
    class?: string;
    className?: string;
    [key: string]: unknown;
  }

  let {
    position = "top-right",
    messages = $bindable(),
    onclose,
    class: classProp = "",
    className = "",
    ...restProps
  }: Props = $props();

  let storeMessages = $state<ToastMessage[]>(toastStore.getMessages());

  $effect(() => {
    const unsubscribe = toastStore.subscribe((next) => {
      storeMessages = next;
    });
    return unsubscribe;
  });

  const activeMessages = $derived(messages ?? storeMessages);

  function remove(id: number) {
    if (messages !== undefined) {
      messages = messages.filter((m) => m.id !== id);
    } else {
      toastStore.remove(id);
    }
    onclose?.(id);
  }
</script>

{#if activeMessages.length > 0}
  <div
    class={`hf-toast-container rk-toast-container hf-toast-container--${position} ${classProp} ${className}`.trim()}
    aria-live="polite"
    aria-atomic="true"
    {...restProps}
  >
    {#each activeMessages as msg (msg.id)}
      <div
        class={`hf-toast-item hf-toast rk-toast-item hf-toast-item--${msg.severity}`}
        role="alert"
        onmouseenter={() => toastStore.pause(msg.id)}
        onmouseleave={() => toastStore.resume(msg.id)}
      >
        <div class="hf-toast-content rk-toast-content">
          {#if msg.summary}
            <div class="hf-toast-title">{msg.summary}</div>
          {/if}
          {#if msg.detail}
            <div class="hf-toast-detail">{msg.detail}</div>
          {/if}
        </div>
        <button
          type="button"
          aria-label="Close"
          class="hf-toast-close"
          onclick={() => remove(msg.id)}
        >
          ×
        </button>
      </div>
    {/each}
  </div>
{/if}
