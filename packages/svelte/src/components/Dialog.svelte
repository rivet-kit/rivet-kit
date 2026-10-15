<script lang="ts">
  import type { BaseDialogProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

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
    class: className = "",
    id,
    onhide,
    children,
    footer,
    ...restProps
  }: Props = $props();

  function close() {
    visible = false;
    onhide?.();
  }
</script>

{#if visible}
  <div {id} class={`hf-dialog ${className}`.trim()} role="dialog" aria-modal="true" {...restProps}>
    <div
      class="hf-dialog__backdrop"
      onclick={close}
      onkeydown={(e) => e.key === "Escape" && close()}
      role="button"
      tabindex="-1"
    ></div>
    <div class="hf-dialog__panel">
      {#if header || closable}
        <div class="hf-dialog__header">
          {#if typeof header === "string"}
            <h3 class="hf-dialog__title">{header}</h3>
          {:else if header}
            {@render header()}
          {/if}
          {#if closable}
            <button type="button" class="hf-dialog__close" aria-label="Close" onclick={close}>
              <span aria-hidden="true">&times;</span>
            </button>
          {/if}
        </div>
      {/if}
      <div class="hf-dialog__content">
        {#if children}
          {@render children()}
        {/if}
      </div>
      {#if footer}
        <div class="hf-dialog__footer">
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
