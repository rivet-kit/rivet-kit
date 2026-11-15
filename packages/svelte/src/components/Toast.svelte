<script lang="ts">
  import type { BaseToastProps, ToastMessage } from "@rivet-kit/core";

  interface Props extends BaseToastProps {
    messages?: ToastMessage[];
    onclose?: (id: number) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    position = "top-right",
    messages = $bindable([]),
    onclose,
    class: className = "",
    ...restProps
  }: Props = $props();

  function remove(id: number) {
    messages = messages.filter((m) => m.id !== id);
    onclose?.(id);
  }
</script>

{#if messages.length > 0}
  <div
    class={`hf-toast-container hf-toast-container--${position} ${className}`.trim()}
    aria-live="polite"
    aria-atomic="true"
    {...restProps}
  >
    {#each messages as msg (msg.id)}
      <div class={`hf-toast-item hf-toast hf-toast-item--${msg.severity}`} role="alert">
        <div class="hf-toast-content">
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
