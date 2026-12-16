<script lang="ts" module>
  /**
   * Accessible tabbed interface supporting keyboard navigation and either an `items` array or compound sub-components.
   */
  import type { TabValue } from "@rivet-kit/core";

  export const TABS_CTX = Symbol("hf-tabs");

  export interface TabsContext {
    getActiveTab: () => TabValue;
    selectTab: (val: TabValue) => void;
  }

  export interface TabItem {
    value: TabValue;
    label: string;
    content?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import type { BaseTabsProps } from "@rivet-kit/core";
  import { setContext, type Snippet } from "svelte";

  interface Props extends BaseTabsProps {
    items?: TabItem[];
    onvaluechange?: (value: TabValue) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }

  let {
    value = $bindable(),
    defaultValue = "0",
    items = [],
    onvaluechange,
    class: className = "",
    children,
    ...restProps
  }: Props = $props();

  let internalValue = $state<TabValue | undefined>(undefined);

  function getActiveTab(): TabValue {
    if (value !== undefined) return value;
    if (internalValue !== undefined) return internalValue;
    return items.length > 0 ? items[0].value : defaultValue;
  }

  function selectTab(val: TabValue) {
    internalValue = val;
    value = val;
    onvaluechange?.(val);
  }

  setContext<TabsContext>(TABS_CTX, { getActiveTab, selectTab });
</script>

<div class={`hf-tabs rk-tabs ${className}`.trim()} {...restProps}>
  {#if items && items.length > 0}
    <div role="tablist" class="hf-tabs__list rk-tablist">
      {#each items as item (item.value)}
        {@const isActive = getActiveTab() === item.value}
        <button
          type="button"
          role="tab"
          id={`tab-${item.value}`}
          aria-controls={`tabpanel-${item.value}`}
          aria-selected={isActive}
          tabindex={isActive ? 0 : -1}
          disabled={item.disabled}
          class={`hf-tabs__tab rk-tab ${isActive ? "hf-tabs__tab--active" : ""} ${item.disabled ? "hf-tabs__tab--disabled" : ""}`.trim()}
          onclick={() => !item.disabled && selectTab(item.value)}
        >
          {item.label}
        </button>
      {/each}
    </div>
    <div class="hf-tabs__panels rk-tabpanels">
      {#each items as item (item.value)}
        {#if getActiveTab() === item.value}
          <div
            role="tabpanel"
            id={`tabpanel-${item.value}`}
            aria-labelledby={`tab-${item.value}`}
            tabindex="0"
            class="hf-tabs__panel rk-tabpanel"
          >
            {item.content ?? ""}
          </div>
        {/if}
      {/each}
    </div>
  {/if}
  {#if children}
    {@render children()}
  {/if}
</div>
