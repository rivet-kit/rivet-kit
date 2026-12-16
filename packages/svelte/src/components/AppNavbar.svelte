<script lang="ts">
  /**
   * Top-level application navigation bar with brand slot, navigation links, locale selector, and theme toggle.
   */
  import type { AppNavbarLink, AppNavbarLocaleOption, BaseAppNavbarProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends Partial<Omit<BaseAppNavbarProps, "links">> {
    homeTo?: string;
    links?: AppNavbarLink[] | Snippet;
    locale?: string;
    localeOptions?: AppNavbarLocaleOption[];
    localeAriaLabel?: string;
    themeIcon?: string;
    themeLabel?: string;
    brandName?: string;
    logoSrc?: string;
    menuOpenLabel?: string;
    menuCloseLabel?: string;
    compactMobile?: boolean;
    onUpdateLocale?: (value: string) => void;
    onToggleTheme?: () => void;
    class?: string;
    className?: string;
    brand?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    homeTo = "/",
    links,
    locale = $bindable(""),
    localeOptions = [],
    localeAriaLabel = "Select Language",
    themeIcon,
    themeLabel = "Toggle theme",
    brandName = "Rivet Kit",
    logoSrc,
    menuOpenLabel = "Open navigation menu",
    menuCloseLabel = "Close navigation menu",
    compactMobile = false,
    onUpdateLocale,
    onToggleTheme,
    class: classProp = "",
    className = "",
    brand,
    actions,
    children,
    ...restProps
  }: Props = $props();

  let drawerOpen = $state(false);
</script>

<header class={`hf-navbar rk-navbar ${classProp} ${className}`.trim()} {...restProps}>
  <div class="hf-navbar__inner rk-navbar__inner">
    <div class="hf-navbar__start rk-navbar__start">
      {#if brand}
        <div class="hf-navbar__brand rk-navbar__brand">
          {@render brand()}
        </div>
      {:else}
        <a href={homeTo || "/"} class="hf-navbar__brand rk-navbar__brand">
          {#if logoSrc}
            <img
              src={logoSrc}
              alt=""
              class="hf-navbar__logo hf-navbar__brand-img rk-navbar__brand-img"
            />
          {/if}
          <span class="hf-navbar__title hf-navbar__brand-text rk-navbar__brand-text">
            {brandName}
          </span>
        </a>
      {/if}
    </div>

    <nav class="hf-navbar__nav hf-navbar__links rk-navbar__links">
      {#if Array.isArray(links)}
        {#each links as link, idx (idx)}
          <a
            href={link.href ?? link.to ?? "#"}
            class={`hf-navbar__link rk-navbar__link ${link.active ? "hf-navbar__link--active rk-navbar__link--active" : ""}`.trim()}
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

    <div class="hf-navbar__actions rk-navbar__actions">
      {#if localeOptions.length > 0 || themeIcon}
        <div class="hf-navbar__actions-group rk-navbar__actions-group">
          {#if localeOptions.length > 0}
            <select
              aria-label={localeAriaLabel}
              value={locale}
              onchange={(e) => {
                const val = (e.currentTarget as HTMLSelectElement).value;
                locale = val;
                onUpdateLocale?.(val);
              }}
              class={`hf-select hf-input hf-navbar__locale-select rk-navbar__locale-select ${compactMobile ? "hf-navbar__locale-select--compact rk-navbar__locale-select--compact" : ""}`.trim()}
            >
              {#each localeOptions as opt (opt.value)}
                <option value={opt.value}>{opt.label}</option>
              {/each}
            </select>
          {/if}
          {#if themeIcon}
            <button
              type="button"
              aria-label={themeLabel}
              onclick={() => onToggleTheme?.()}
              class={`hf-navbar__theme-btn rk-navbar__theme-btn ${compactMobile ? "hf-navbar__theme-btn--compact rk-navbar__theme-btn--compact" : ""}`.trim()}
            >
              <HfIcon name={themeIcon} size={16} />
              <span>{themeIcon === "moon" ? "Dark" : "Light"}</span>
            </button>
          {/if}
        </div>
      {/if}
      {#if actions}
        {@render actions()}
      {/if}
      {#if compactMobile}
        <button
          type="button"
          class="hf-navbar__toggle rk-navbar__toggle"
          aria-label={drawerOpen ? menuCloseLabel : menuOpenLabel}
          aria-expanded={drawerOpen}
          onclick={() => (drawerOpen = !drawerOpen)}
        >
          <HfIcon name={drawerOpen ? "close" : "menu"} size={20} />
        </button>
      {/if}
    </div>
  </div>
</header>
