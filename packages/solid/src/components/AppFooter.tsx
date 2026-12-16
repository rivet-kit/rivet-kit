import type { BaseAppFooterProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { For, Show } from "solid-js";

export interface AppFooterProps extends Partial<BaseAppFooterProps> {
  id?: string;
  brandName?: string;
  copyright?: string;
  class?: string;
  className?: string;
  onUpdateNewsletterEmail?: (value: string) => void;
  onSubmitNewsletter?: (event: SubmitEvent) => void;
  children?: JSX.Element;
}

/**
 * Application footer with brand summary, multi-column link groups, newsletter form, and copyright bar.
 */
export const AppFooter: Component<AppFooterProps> = (props) => {
  const resolvedBrand = () => props.appName ?? props.brandName;
  const resolvedCopyright = () =>
    props.copyrightText ??
    props.copyright ??
    `© ${new Date().getFullYear()} Rivet Kit. MIT Licensed.`;
  const hasColumns = () => Array.isArray(props.columns) && props.columns.length > 0;
  const hasBrandSection = () =>
    Boolean(resolvedBrand() || props.tagline || props.logoSrc || props.newsletterTitle);

  return (
    <footer
      id={props.id}
      class={`hf-footer rk-footer ${props.className || props.class || ""}`.trim()}
    >
      <div class="hf-footer__inner rk-footer__inner">
        <Show when={hasBrandSection()}>
          <div class="hf-footer__brand-col rk-footer__brand-col">
            <Show when={resolvedBrand() || props.logoSrc}>
              <div class="hf-footer__brand rk-footer__brand">
                <Show when={props.logoSrc}>
                  <img src={props.logoSrc} alt="" class="hf-footer__logo rk-footer__logo" />
                </Show>
                <Show when={resolvedBrand()}>
                  <span class="hf-footer__app-name rk-footer__app-name">{resolvedBrand()}</span>
                </Show>
              </div>
            </Show>
            <Show when={props.tagline}>
              <p class="hf-footer__tagline rk-footer__tagline">{props.tagline}</p>
            </Show>
            <Show when={props.newsletterTitle}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  props.onSubmitNewsletter?.(e);
                }}
                class="hf-footer__newsletter rk-footer__newsletter"
              >
                <label
                  for="rivet-footer-newsletter-email"
                  class="hf-footer__newsletter-label rk-footer__newsletter-label"
                >
                  {props.newsletterTitle}
                </label>
                <div class="hf-footer__newsletter-field rk-footer__newsletter-field">
                  <input
                    id="rivet-footer-newsletter-email"
                    type="email"
                    required
                    placeholder={props.newsletterPlaceholder || "Enter email"}
                    value={props.newsletterEmail || ""}
                    disabled={props.isNewsletterSubmitting}
                    onInput={(e) => props.onUpdateNewsletterEmail?.(e.currentTarget.value)}
                    class="hf-input hf-footer__newsletter-input rk-footer__newsletter-input"
                  />
                  <button
                    type="submit"
                    disabled={props.isNewsletterSubmitting}
                    class="hf-btn rk-btn hf-btn--solid hf-btn--primary hf-btn--md"
                  >
                    <span class="hf-btn__label">
                      {props.isNewsletterSubmitting
                        ? props.newsletterSubmittingLabel || "Subscribing..."
                        : props.newsletterCta || "Subscribe"}
                    </span>
                  </button>
                </div>
              </form>
            </Show>
          </div>
        </Show>

        <Show
          when={hasColumns()}
          fallback={
            <>
              <div class="hf-footer__copyright rk-footer__copyright">{resolvedCopyright()}</div>
              <div class="hf-footer__links rk-footer__links">{props.children}</div>
            </>
          }
        >
          <div class="hf-footer__columns rk-footer__columns">
            <For each={props.columns || []}>
              {(col) => (
                <div class="hf-footer__column rk-footer__column">
                  <h4 class="hf-footer__column-title rk-footer__column-title">{col.title}</h4>
                  <ul class="hf-footer__links rk-footer__links">
                    <For each={col.links}>
                      {(link) => (
                        <li>
                          <Show
                            when={link.href || link.to}
                            fallback={
                              <button
                                type="button"
                                disabled={link.disabled}
                                onClick={() => link.onSelect?.()}
                                class="hf-footer__link rk-footer__link"
                              >
                                {link.label}
                              </button>
                            }
                          >
                            <a href={link.href ?? link.to} class="hf-footer__link rk-footer__link">
                              {link.label}
                            </a>
                          </Show>
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              )}
            </For>
          </div>
        </Show>
      </div>

      <Show
        when={
          hasColumns() || props.appVersion || props.socialInstagramLabel || props.socialGithubLabel
        }
      >
        <div class="hf-footer__bottom rk-footer__bottom">
          <div class="hf-footer__copyright rk-footer__copyright">
            <span>{resolvedCopyright()}</span>
            <Show when={props.appVersion}>
              <span class="hf-footer__version rk-footer__version">{props.appVersion}</span>
            </Show>
          </div>
          <Show when={hasColumns() && props.children}>
            <div class="hf-footer__links rk-footer__links">{props.children}</div>
          </Show>
        </div>
      </Show>
    </footer>
  );
};

export const RkFooter = AppFooter;
export default AppFooter;
