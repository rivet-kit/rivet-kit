<script lang="ts">
  /**
   * Application footer with brand summary, multi-column link groups, newsletter form, and copyright bar.
   */
  import type { BaseAppFooterProps } from "@rivet-kit/core";
  import type { Snippet } from "svelte";

  interface Props extends Partial<BaseAppFooterProps> {
    brandName?: string;
    copyright?: string;
    class?: string;
    className?: string;
    onUpdateNewsletterEmail?: (value: string) => void;
    onSubmitNewsletter?: (event: SubmitEvent) => void;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    appName,
    brandName,
    tagline,
    logoSrc,
    columns = [],
    newsletterTitle,
    newsletterPlaceholder = "Enter email",
    newsletterCta = "Subscribe",
    newsletterSubmittingLabel = "Subscribing...",
    newsletterEmail = $bindable(""),
    isNewsletterSubmitting = false,
    copyrightText,
    copyright,
    socialInstagramLabel,
    socialGithubLabel,
    appVersion,
    class: classProp = "",
    className = "",
    onUpdateNewsletterEmail,
    onSubmitNewsletter,
    children,
    ...restProps
  }: Props = $props();

  const resolvedBrand = $derived(appName ?? brandName);
  const resolvedCopyright = $derived(
    copyrightText ?? copyright ?? `© ${new Date().getFullYear()} Rivet Kit. MIT Licensed.`,
  );

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    onSubmitNewsletter?.(e);
  }
</script>

<footer class={`hf-footer rk-footer ${classProp} ${className}`.trim()} {...restProps}>
  <div class="hf-footer__inner rk-footer__inner">
    {#if resolvedBrand || tagline || logoSrc || newsletterTitle}
      <div class="hf-footer__brand-col rk-footer__brand-col">
        {#if resolvedBrand || logoSrc}
          <div class="hf-footer__brand rk-footer__brand">
            {#if logoSrc}
              <img src={logoSrc} alt="" class="hf-footer__logo rk-footer__logo" />
            {/if}
            {#if resolvedBrand}
              <span class="hf-footer__app-name rk-footer__app-name">{resolvedBrand}</span>
            {/if}
          </div>
        {/if}
        {#if tagline}
          <p class="hf-footer__tagline rk-footer__tagline">{tagline}</p>
        {/if}
        {#if newsletterTitle}
          <form onsubmit={handleSubmit} class="hf-footer__newsletter rk-footer__newsletter">
            <label
              for="rivet-footer-newsletter-email"
              class="hf-footer__newsletter-label rk-footer__newsletter-label"
            >
              {newsletterTitle}
            </label>
            <div class="hf-footer__newsletter-field rk-footer__newsletter-field">
              <input
                id="rivet-footer-newsletter-email"
                type="email"
                required
                placeholder={newsletterPlaceholder}
                value={newsletterEmail}
                disabled={isNewsletterSubmitting}
                oninput={(e) => {
                  const val = (e.currentTarget as HTMLInputElement).value;
                  newsletterEmail = val;
                  onUpdateNewsletterEmail?.(val);
                }}
                class="hf-input hf-footer__newsletter-input rk-footer__newsletter-input"
              />
              <button
                type="submit"
                disabled={isNewsletterSubmitting}
                class="hf-btn rk-btn hf-btn--solid hf-btn--primary hf-btn--md"
              >
                <span class="hf-btn__label">
                  {isNewsletterSubmitting ? newsletterSubmittingLabel : newsletterCta}
                </span>
              </button>
            </div>
          </form>
        {/if}
      </div>
    {/if}

    {#if columns && columns.length > 0}
      <div class="hf-footer__columns rk-footer__columns">
        {#each columns as col, cIdx (cIdx)}
          <div class="hf-footer__column rk-footer__column">
            <h4 class="hf-footer__column-title rk-footer__column-title">{col.title}</h4>
            <ul class="hf-footer__links rk-footer__links">
              {#each col.links as link, lIdx (lIdx)}
                <li>
                  {#if link.href || link.to}
                    <a
                      href={link.href ?? link.to}
                      class="hf-footer__link rk-footer__link"
                    >
                      {link.label}
                    </a>
                  {:else}
                    <button
                      type="button"
                      disabled={link.disabled}
                      onclick={link.onSelect}
                      class="hf-footer__link rk-footer__link"
                    >
                      {link.label}
                    </button>
                  {/if}
                </li>
              {/each}
            </ul>
          </div>
        {/each}
      </div>
    {:else}
      <div class="hf-footer__copyright rk-footer__copyright">
        {resolvedCopyright}
      </div>
      {#if children}
        <div class="hf-footer__links rk-footer__links">
          {@render children()}
        </div>
      {/if}
    {/if}
  </div>

  {#if (columns && columns.length > 0) || appVersion || socialInstagramLabel || socialGithubLabel}
    <div class="hf-footer__bottom rk-footer__bottom">
      <div class="hf-footer__copyright rk-footer__copyright">
        <span>{resolvedCopyright}</span>
        {#if appVersion}
          <span class="hf-footer__version rk-footer__version">{appVersion}</span>
        {/if}
      </div>
      {#if children}
        <div class="hf-footer__links rk-footer__links">
          {@render children()}
        </div>
      {/if}
    </div>
  {/if}
</footer>
