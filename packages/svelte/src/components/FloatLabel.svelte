<script lang="ts">
  import type { BaseFloatLabelProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseFloatLabelProps {
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { class: className = "", children, ...restProps }: Props = $props();
</script>

<div class={`hf-floatlabel rk-floatlabel ${className}`.trim()} {...restProps}>
  {#if children}
    {@render children()}
  {/if}
</div>
