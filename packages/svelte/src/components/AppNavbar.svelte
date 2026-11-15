<script lang="ts">
  import type { AppNavbarLink } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props {
    brandName?: string;
    logoSrc?: string;
    homeTo?: string;
    links?: AppNavbarLink[] | Snippet;
    class?: string;
    brand?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    brandName = "Rivet Kit",
    logoSrc,
    homeTo = "/",
    links,
    class: className = "",
    brand,
    actions,
    children,
    ...restProps
  }: Props = $props();
</script>

<header class={`hf-navbar rk-navbar ${className}`.trim()} {...restProps}>
  <div class="hf-navbar__inner rk-navbar__inner">
    <div class="hf-navbar__brand rk-navbar__brand">
      {#if brand}
        {@render brand()}
      {:else}
        {#if logoSrc}
          <img src={logoSrc} alt="" class="hf-navbar__logo hf-navbar__brand-img rk-navbar__brand-img" />
        {/if}
        <span class="hf-navbar__title hf-navbar__brand-text rk-navbar__brand-text">{brandName}</span>
      {/if}
    </div>
    <nav class="hf-navbar__nav hf-navbar__links rk-navbar__links">
      {#if Array.isArray(links)}
        {#each links as link, idx (idx)}
          <a
            href={link.href ?? link.to ?? "#"}
            class={`hf-navbar__link rk-navbar__link ${link.active ? "hf-navbar__link--active" : ""}`.trim()}
          >
            {link.label}
          </a>
        {/each}
      {:else if typeof links === "function"}
        {@render links()}
      {/if}
      {#if children}
        {@render children()}
      {/if}
    </nav>
    {#if actions}
      <div class="hf-navbar__actions rk-navbar__actions">
        {@render actions()}
      </div>
    {/if}
  </div>
</header>
