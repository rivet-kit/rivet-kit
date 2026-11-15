import type { AppNavbarLink, BaseAppNavbarProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { For, Show } from "solid-js";

export interface AppNavbarProps extends Partial<BaseAppNavbarProps> {
  id?: string;
  class?: string;
  className?: string;
  brandName?: string;
  logoSrc?: string;
  links?: AppNavbarLink[];
  brand?: JSX.Element;
  actions?: JSX.Element;
  children?: JSX.Element;
}

export const AppNavbar: Component<AppNavbarProps> = (props) => {
  return (
    <header
      id={props.id}
      class={`hf-navbar rk-navbar ${props.className || props.class || ""}`.trim()}
    >
      <div class="hf-navbar__inner rk-navbar__inner">
        <div class="hf-navbar__brand rk-navbar__brand">
          <Show
            when={props.brand}
            fallback={
              <>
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
              </>
            }
          >
            {props.brand}
          </Show>
        </div>
        <nav class="hf-navbar__nav hf-navbar__links rk-navbar__links">
          <Show when={Array.isArray(props.links) && props.links.length > 0}>
            <For each={props.links}>
              {(link) => (
                <a
                  href={link.href ?? link.to ?? "#"}
                  class={`hf-navbar__link rk-navbar__link ${link.active ? "hf-navbar__link--active" : ""}`.trim()}
                >
                  {link.label}
                </a>
              )}
            </For>
          </Show>
          {props.children}
        </nav>
        <div class="hf-navbar__actions rk-navbar__actions">{props.actions}</div>
      </div>
    </header>
  );
};

export const RkNavbar = AppNavbar;
export default AppNavbar;
