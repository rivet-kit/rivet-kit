import type { BaseAppFooterProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface AppFooterProps extends Partial<BaseAppFooterProps> {
  id?: string;
  class?: string;
  className?: string;
  copyright?: string;
  children?: JSX.Element;
}

export const AppFooter: Component<AppFooterProps> = (props) => {
  const copyrightText = () =>
    typeof props.copyright === "string"
      ? props.copyright
      : `© ${new Date().getFullYear()} Rivet Kit. MIT Licensed.`;

  return (
    <footer id={props.id} class={`hf-footer ${props.className || props.class || ""}`.trim()}>
      <div class="hf-footer__inner">
        <div class="hf-footer__copyright">{copyrightText()}</div>
        <div class="hf-footer__links">{props.children}</div>
      </div>
    </footer>
  );
};

export const RkFooter = AppFooter;
export default AppFooter;
