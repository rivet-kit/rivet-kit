<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    copyright?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    copyright = `© ${new Date().getFullYear()} Rivet Kit. MIT Licensed.`,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();
</script>

<footer class={`hf-footer ${className}`.trim()} {...restProps}>
  <div class="hf-footer__inner">
    <div class="hf-footer__copyright">
      {copyright}
    </div>
    {#if children}
      <div class="hf-footer__links">
        {@render children()}
      </div>
    {/if}
  </div>
</footer>
