import React, { createContext, useContext, useState } from "react";
import type { TabValue, BaseTabsProps, BaseTabProps, BaseTabPanelProps } from "@rivet-kit/core";

export type { TabValue };

export interface TabContextType {
  activeTab: TabValue;
  selectTab: (value: TabValue) => void;
}

export const TabContext = createContext<TabContextType | null>(null);
export const useTab = () => useContext(TabContext);

export interface TabsProps extends BaseTabsProps {
  onValueChange?: (value: TabValue) => void;
  className?: string;
  children?: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({
  value: controlledValue,
  defaultValue = "0",
  onValueChange,
  className = "",
  children,
}) => {
  const [internalValue, setInternalValue] = useState<TabValue>(defaultValue);
  const activeTab = controlledValue ?? internalValue;

  const selectTab = (val: TabValue) => {
    setInternalValue(val);
    onValueChange?.(val);
  };

  return (
    <TabContext.Provider value={{ activeTab, selectTab }}>
      <div className={`rk-tabs p-tabs ${className}`.trim()}>{children}</div>
    </TabContext.Provider>
  );
};

export const TabList: React.FC<{ className?: string; children?: React.ReactNode }> = ({
  className = "",
  children,
}) => {
  return (
    <div
      className={`p-tablist flex border-b border-gray-200 dark:border-gray-800 gap-2 ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export interface TabProps extends BaseTabProps {
  className?: string;
  children?: React.ReactNode;
}

export const Tab: React.FC<TabProps> = ({ value, className = "", children }) => {
  const ctx = useTab();
  const isActive = ctx ? ctx.activeTab === value : false;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      className={`p-tab px-4 py-2 font-semibold text-sm border-b-2 transition-colors cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 ${
        isActive
          ? "border-emerald-600 text-emerald-600 dark:text-emerald-400"
          : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
      } ${className}`.trim()}
      onClick={() => ctx?.selectTab(value)}
    >
      {children}
    </button>
  );
};

export const TabPanels: React.FC<{ className?: string; children?: React.ReactNode }> = ({
  className = "",
  children,
}) => {
  return <div className={`p-tabpanels pt-3 ${className}`.trim()}>{children}</div>;
};

export interface TabPanelProps extends BaseTabPanelProps {
  className?: string;
  children?: React.ReactNode;
}

export const TabPanel: React.FC<TabPanelProps> = ({ value, className = "", children }) => {
  const ctx = useTab();
  if (ctx && ctx.activeTab !== value) return null;

  return (
    <div role="tabpanel" className={`p-tabpanel text-sm ${className}`.trim()}>
      {children}
    </div>
  );
};

export default Tabs;
