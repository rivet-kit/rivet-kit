<script lang="ts">
  import type { BaseMessageProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseMessageProps {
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

<div
  class={`hf-message rk-message hf-message--${severity} ${className}`.trim()}
  role="alert"
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else}
    {text ?? ""}
  {/if}
</div>
