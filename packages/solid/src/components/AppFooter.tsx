import type { BaseAppFooterProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";

export interface AppFooterProps extends BaseAppFooterProps {
  id?: string;
  children?: JSX.Element;
  [key: string]: unknown;
}

export const AppFooter: Component<AppFooterProps> = (props) => {
  const copyrightText = () =>
    typeof props.copyright === "string"
      ? props.copyright
      : `© ${new Date().getFullYear()} Rivet Kit. MIT Licensed.`;

  return (
    <footer
      id={props.id}
      class={`hf-footer py-10 px-6 border-t border-slate-800 ${props.className || props.class || ""}`.trim()}
    >
      <div class="hf-footer__inner max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="hf-footer__copyright text-sm text-slate-400">{copyrightText()}</div>
        <div class="hf-footer__links flex items-center gap-6 text-sm text-slate-400">
          {props.children}
        </div>
      </div>
    </footer>
  );
};

export const RkFooter = AppFooter;
export default AppFooter;
