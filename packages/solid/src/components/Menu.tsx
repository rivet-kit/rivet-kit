import type { BaseMenuItem, BaseMenuProps } from "@rivet-kit/core";
import type { Component } from "solid-js";
import { For, Show } from "solid-js";
import { HfIcon } from "./HfIcon";

export type MenuItem = BaseMenuItem;

export interface MenuProps extends BaseMenuProps {
  id?: string;
  class?: string;
  className?: string;
}

/**
 * Vertical action menu rendering command buttons, links, icons, and visual separators.
 */
export const Menu: Component<MenuProps> = (props) => {
  return (
    <ul
      id={props.id}
      role="menu"
      class={`hf-menu rk-menu ${props.className || props.class || ""}`.trim()}
    >
      <For each={props.model || []}>
        {(item) => (
          <Show
            when={!item.separator}
            fallback={
              <li role="separator">
                <hr class="hf-menu-separator rk-menu-separator" />
              </li>
            }
          >
            <li
              role="menuitem"
              tabIndex={item.disabled ? -1 : 0}
              aria-disabled={item.disabled || undefined}
              class={`hf-menu-item rk-menu-item ${item.disabled ? "hf-menu-item--disabled" : ""}`.trim()}
              onClick={(e) => {
                if (!item.disabled) {
                  item.command?.({ originalEvent: e, item });
                }
              }}
            >
              <Show
                when={item.url}
                fallback={
                  <>
                    <Show when={item.icon}>
                      <span class="hf-menu-item__icon rk-menu-item__icon">
                        <HfIcon name={item.icon} size="1rem" />
                      </span>
                    </Show>
                    <span class="hf-menu__label rk-menu__label">{item.label}</span>
                  </>
                }
              >
                <a href={item.url} class="hf-menu__link rk-menu__link">
                  <Show when={item.icon}>
                    <span class="hf-menu-item__icon rk-menu-item__icon">
                      <HfIcon name={item.icon} size="1rem" />
                    </span>
                  </Show>
                  <span class="hf-menu__label rk-menu__label">{item.label}</span>
                </a>
              </Show>
            </li>
          </Show>
        )}
      </For>
    </ul>
  );
};

export const RkMenu = Menu;
export default Menu;
