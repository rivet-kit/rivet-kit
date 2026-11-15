import type { BaseBreadcrumbItem as BreadcrumbItem, BaseBreadcrumbProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { For, Show } from "solid-js";

export type { BreadcrumbItem };

export interface BreadcrumbProps extends BaseBreadcrumbProps {
  id?: string;
  class?: string;
  className?: string;
}

export const Breadcrumb: Component<BreadcrumbProps> = (props) => {
  const items = () => props.model || [];

  return (
    <nav
      id={props.id}
      class={`hf-breadcrumb rk-breadcrumb ${props.className || props.class || ""}`.trim()}
      aria-label="Breadcrumb"
    >
      <Show when={props.home}>
        {(home) => (
          <span class="hf-breadcrumb__item">
            <Show
              when={home().url}
              fallback={<span class="hf-breadcrumb__home">{home().label || "Home"}</span>}
            >
              <a href={home().url} class="hf-breadcrumb__link">
                {home().label || "Home"}
              </a>
            </Show>
            <span class="hf-breadcrumb__separator">/</span>
          </span>
        )}
      </Show>
      <For each={items()}>
        {(item, index) => (
          <>
            <span class="hf-breadcrumb__item">
              <Show
                when={item.url}
                fallback={<span class="hf-breadcrumb__label">{item.label}</span>}
              >
                <a href={item.url} class="hf-breadcrumb__link">
                  {item.label}
                </a>
              </Show>
            </span>
            <Show when={index() < items().length - 1}>
              <span class="hf-breadcrumb__separator">/</span>
            </Show>
          </>
        )}
      </For>
    </nav>
  );
};

export const RkBreadcrumb = Breadcrumb;
export default Breadcrumb;
