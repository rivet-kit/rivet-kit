import type { BaseTabPanelProps, BaseTabProps, BaseTabsProps, TabValue } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { For, Show, createContext, createSignal, useContext } from "solid-js";

export type { TabValue };

export interface TabItem {
  value: TabValue;
  label: string;
  content?: string;
  disabled?: boolean;
}

export interface TabContextType {
  activeTab: () => TabValue;
  selectTab: (value: TabValue) => void;
}

export const TabContext = createContext<TabContextType>();
export const useTab = () => useContext(TabContext);

export interface TabsProps extends BaseTabsProps {
  items?: TabItem[];
  onValueChange?: (value: TabValue) => void;
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

/**
 * Accessible tabbed interface supporting either an `items` array or compound sub-components (`TabList`, `Tab`, `TabPanels`, `TabPanel`).
 */
export const Tabs: Component<TabsProps> = (props) => {
  const [internalValue, setInternalValue] = createSignal<TabValue>(
    props.defaultValue ?? props.items?.[0]?.value ?? "0",
  );
  const activeTab = () => (props.value !== undefined ? props.value : internalValue());

  const selectTab = (val: TabValue) => {
    setInternalValue(val);
    props.onValueChange?.(val);
  };

  return (
    <TabContext.Provider value={{ activeTab, selectTab }}>
      <div id={props.id} class={`hf-tabs rk-tabs ${props.className || props.class || ""}`.trim()}>
        <Show when={props.items && props.items.length > 0}>
          <TabList>
            <For each={props.items}>
              {(item) => (
                <Tab value={item.value} disabled={item.disabled}>
                  {item.label}
                </Tab>
              )}
            </For>
          </TabList>
          <TabPanels>
            <For each={props.items}>
              {(item) => <TabPanel value={item.value}>{item.content}</TabPanel>}
            </For>
          </TabPanels>
        </Show>
        {props.children}
      </div>
    </TabContext.Provider>
  );
};

export const TabList: Component<{
  class?: string;
  className?: string;
  children?: JSX.Element;
}> = (props) => {
  return (
    <div
      role="tablist"
      class={`hf-tabs__list rk-tablist ${props.className || props.class || ""}`.trim()}
    >
      {props.children}
    </div>
  );
};

export interface TabProps extends BaseTabProps {
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Tab: Component<TabProps> = (props) => {
  const ctx = useTab();
  const isActive = () => (ctx ? ctx.activeTab() === props.value : false);

  return (
    <button
      type="button"
      role="tab"
      id={`tab-${props.value}`}
      aria-controls={`tabpanel-${props.value}`}
      aria-selected={isActive()}
      tabIndex={isActive() ? 0 : -1}
      disabled={props.disabled}
      class={`hf-tabs__tab rk-tab ${isActive() ? "hf-tabs__tab--active" : ""} ${props.disabled ? "hf-tabs__tab--disabled" : ""} ${props.className || props.class || ""}`.trim()}
      onClick={() => !props.disabled && ctx?.selectTab(props.value)}
    >
      {props.children}
    </button>
  );
};

export const TabPanels: Component<{
  class?: string;
  className?: string;
  children?: JSX.Element;
}> = (props) => {
  return (
    <div class={`hf-tabs__panels rk-tabpanels ${props.className || props.class || ""}`.trim()}>
      {props.children}
    </div>
  );
};

export interface TabPanelProps extends BaseTabPanelProps {
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const TabPanel: Component<TabPanelProps> = (props) => {
  const ctx = useTab();
  const isActive = () => (ctx ? ctx.activeTab() === props.value : true);

  return (
    <Show when={isActive()}>
      <div
        role="tabpanel"
        id={`tabpanel-${props.value}`}
        aria-labelledby={`tab-${props.value}`}
        tabIndex={0}
        class={`hf-tabs__panel rk-tabpanel ${props.className || props.class || ""}`.trim()}
      >
        {props.children}
      </div>
    </Show>
  );
};

export const RkTabs = Tabs;
export default Tabs;
