import type { BaseAppNavbarProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface AppNavbarProps extends BaseAppNavbarProps {
  id?: string;
  brand?: JSX.Element;
  actions?: JSX.Element;
  children?: JSX.Element;
  [key: string]: unknown;
}

export const AppNavbar: Component<AppNavbarProps> = (props) => {
  return (
    <header id={props.id} class={`hf-navbar ${props.className || props.class || ""}`.trim()}>
      <div class="hf-navbar__inner flex items-center justify-between px-6 py-4">
        <div class="hf-navbar__brand flex items-center gap-3">
          {props.brand || <span class="font-bold text-lg text-white">Rivet Kit</span>}
        </div>
        <nav class="hf-navbar__nav flex items-center gap-4">{props.children}</nav>
        <div class="hf-navbar__actions flex items-center gap-3">{props.actions}</div>
      </div>
    </header>
  );
};

export const RkNavbar = AppNavbar;
export default AppNavbar;
