import type { BaseAppNavbarProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface AppNavbarProps extends Partial<BaseAppNavbarProps> {
  id?: string;
  class?: string;
  className?: string;
  brand?: JSX.Element;
  actions?: JSX.Element;
  children?: JSX.Element;
}

export const AppNavbar: Component<AppNavbarProps> = (props) => {
  return (
    <header id={props.id} class={`hf-navbar ${props.className || props.class || ""}`.trim()}>
      <div class="hf-navbar__inner">
        <div class="hf-navbar__brand">
          {props.brand || <span class="hf-navbar__title">Rivet Kit</span>}
        </div>
        <nav class="hf-navbar__nav">{props.children}</nav>
        <div class="hf-navbar__actions">{props.actions}</div>
      </div>
    </header>
  );
};

export const RkNavbar = AppNavbar;
export default AppNavbar;
