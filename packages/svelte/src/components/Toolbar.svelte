<script lang="ts">
  import type { BaseToolbarProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends BaseToolbarProps {
    start?: Snippet;
    center?: Snippet;
    end?: Snippet;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let { start, center, end, class: className = "", children, ...restProps }: Props = $props();
</script>

<div class={`hf-toolbar rk-toolbar ${className}`.trim()} role="toolbar" {...restProps}>
  <div class="hf-toolbar__start rk-toolbar__start">
    {#if start}
      {@render start()}
    {/if}
  </div>
  {#if center}
    <div class="hf-toolbar__center rk-toolbar__center">
      {@render center()}
    </div>
  {/if}
  <div class="hf-toolbar__end rk-toolbar__end">
    {#if end}
      {@render end()}
    {:else if children}
      {@render children()}
    {/if}
  </div>
</div>
