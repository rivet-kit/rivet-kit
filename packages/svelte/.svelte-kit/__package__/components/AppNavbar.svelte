<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    brandName?: string;
    logoSrc?: string;
    class?: string;
    brand?: Snippet;
    links?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    brandName = "Rivet Kit",
    logoSrc,
    class: className = "",
    brand,
    links,
    actions,
    children,
    ...restProps
  }: Props = $props();
</script>

<header class={`hf-navbar ${className}`.trim()} {...restProps}>
  <div class="hf-navbar__inner">
    <div class="hf-navbar__brand">
      {#if brand}
        {@render brand()}
      {:else}
        {#if logoSrc}
          <img src={logoSrc} alt="" class="hf-navbar__logo" />
        {/if}
        <span class="hf-navbar__title">{brandName}</span>
      {/if}
    </div>
    <nav class="hf-navbar__nav">
      {#if links}
        {@render links()}
      {/if}
      {#if children}
        {@render children()}
      {/if}
    </nav>
    {#if actions}
      <div class="hf-navbar__actions">
        {@render actions()}
      </div>
    {/if}
  </div>
</header>
