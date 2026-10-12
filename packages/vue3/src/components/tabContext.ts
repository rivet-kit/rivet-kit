import { type ComputedRef, type InjectionKey } from "vue";

export type TabValue = string | number;

export interface TabContext {
  activeTab: ComputedRef<TabValue>;
  selectTab: (value: TabValue) => void;
}

export const tabKey: InjectionKey<TabContext> = Symbol("rk-tabs");
