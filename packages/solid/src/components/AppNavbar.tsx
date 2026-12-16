import type { AppNavbarLink, BaseAppNavbarProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { createSignal, For, Show } from "solid-js";
import { HfIcon } from "./HfIcon";

export interface AppNavbarProps extends Partial<BaseAppNavbarProps> {
  id?: string;
  class?: string;
  className?: string;
  brandName?: string;
  logoSrc?: string;
  homeTo?: string;
  links?: AppNavbarLink[];
  onUpdateLocale?: (value: string) => void;
  onToggleTheme?: () => void;
  brand?: JSX.Element;
  actions?: JSX.Element;
  children?: JSX.Element;
}

/**
 * Top-level application navigation bar with brand slot, links, locale selector, and theme toggle.
 */
export const AppNavbar: Component<AppNavbarProps> = (props) => {
  const [drawerOpen, setDrawerOpen] = createSignal(false);

  return (
    <header
      id={props.id}
      class={`hf-navbar rk-navbar ${props.className || props.class || ""}`.trim()}
    >
      <div class="hf-navbar__inner rk-navbar__inner">
        <div class="hf-navbar__start rk-navbar__start">
          <Show
            when={props.brand}
            fallback={
              <a href={props.homeTo || "/"} class="hf-navbar__brand rk-navbar__brand">
                <Show when={props.logoSrc}>
                  <img
                    src={props.logoSrc}
                    alt=""
                    class="hf-navbar__logo hf-navbar__brand-img rk-navbar__brand-img"
                  />
                </Show>
                <span class="hf-navbar__title hf-navbar__brand-text rk-navbar__brand-text">
                  {props.brandName || "Rivet Kit"}
                </span>
              </a>
            }
          >
            <div class="hf-navbar__brand rk-navbar__brand">{props.brand}</div>
          </Show>
        </div>

        <nav class="hf-navbar__nav hf-navbar__links rk-navbar__links">
          <Show when={Array.isArray(props.links) && props.links.length > 0}>
            <For each={props.links}>
              {(link) => (
                <a
                  href={link.href ?? link.to ?? "#"}
                  class={`hf-navbar__link rk-navbar__link ${link.active ? "hf-navbar__link--active rk-navbar__link--active" : ""}`.trim()}
                >
                  {link.label}
                </a>
              )}
            </For>
          </Show>
          {props.children}
        </nav>

        <div class="hf-navbar__actions rk-navbar__actions">
          <Show
            when={
              (props.localeOptions && props.localeOptions.length > 0) || Boolean(props.themeIcon)
            }
          >
            <div class="hf-navbar__actions-group rk-navbar__actions-group">
              <Show when={props.localeOptions && props.localeOptions.length > 0}>
                <select
                  aria-label={props.localeAriaLabel || "Select Language"}
                  value={props.locale || ""}
                  onChange={(e) => props.onUpdateLocale?.(e.currentTarget.value)}
                  class={`hf-select hf-input hf-navbar__locale-select rk-navbar__locale-select ${props.compactMobile ? "hf-navbar__locale-select--compact rk-navbar__locale-select--compact" : ""}`.trim()}
                >
                  <For each={props.localeOptions || []}>
                    {(opt) => <option value={opt.value}>{opt.label}</option>}
                  </For>
                </select>
              </Show>
              <Show when={props.themeIcon}>
                <button
                  type="button"
                  aria-label={props.themeLabel || "Toggle theme"}
                  onClick={() => props.onToggleTheme?.()}
                  class={`hf-navbar__theme-btn rk-navbar__theme-btn ${props.compactMobile ? "hf-navbar__theme-btn--compact rk-navbar__theme-btn--compact" : ""}`.trim()}
                >
                  <HfIcon name={props.themeIcon!} size={16} />
                  <span>{props.themeIcon === "moon" ? "Dark" : "Light"}</span>
                </button>
              </Show>
            </div>
          </Show>
          {props.actions}
          <Show when={props.compactMobile}>
            <button
              type="button"
              class="hf-navbar__toggle rk-navbar__toggle"
              aria-label={
                drawerOpen()
                  ? props.menuCloseLabel || "Close navigation menu"
                  : props.menuOpenLabel || "Open navigation menu"
              }
              aria-expanded={drawerOpen()}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <HfIcon name={drawerOpen() ? "close" : "menu"} size={20} />
            </button>
          </Show>
        </div>
      </div>
    </header>
  );
};

export const RkNavbar = AppNavbar;
export default AppNavbar;
