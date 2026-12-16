<script lang="ts">
  /**
   * Vertical action menu rendering command buttons, links, icons, and visual separators.
   */
  import type { BaseMenuProps } from "@rivet-kit/core";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends BaseMenuProps {
    class?: string;
    [key: string]: unknown;
  }

  let { model = [], class: className = "", ...restProps }: Props = $props();
</script>

<ul role="menu" class={`hf-menu rk-menu ${className}`.trim()} {...restProps}>
  {#each model as item, idx (idx)}
    {#if item.separator}
      <li role="separator">
        <hr class="hf-menu-separator rk-menu-separator" />
      </li>
    {:else}
      <li
        role="menuitem"
        tabindex={item.disabled ? -1 : 0}
        aria-disabled={item.disabled || undefined}
        class={`hf-menu-item rk-menu-item ${item.disabled ? "hf-menu-item--disabled" : ""}`.trim()}
        onclick={(e) => !item.disabled && item.command?.({ originalEvent: e, item })}
        onkeydown={(e) => {
          if (!item.disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            item.command?.({ originalEvent: e, item });
          }
        }}
      >
        {#if item.url}
          <a href={item.url} class="hf-menu__link rk-menu__link">
            {#if item.icon}
              <span class="hf-menu-item__icon rk-menu-item__icon">
                <HfIcon name={item.icon} size="1rem" />
              </span>
            {/if}
            <span class="hf-menu__label rk-menu__label">{item.label}</span>
          </a>
        {:else}
          {#if item.icon}
            <span class="hf-menu-item__icon rk-menu-item__icon">
              <HfIcon name={item.icon} size="1rem" />
            </span>
          {/if}
          <span class="hf-menu__label rk-menu__label">{item.label}</span>
        {/if}
      </li>
    {/if}
  {/each}
</ul>
