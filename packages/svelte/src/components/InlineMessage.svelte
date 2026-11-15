<script lang="ts">
  import type { BaseInlineMessageProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseInlineMessageProps {
    text?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    severity = "info",
    text,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();
</script>

<span
  class={`hf-inline-message rk-inline-message hf-inline-message--${severity} ${className}`.trim()}
  role="alert"
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else}
    {text ?? ""}
  {/if}
</span>
