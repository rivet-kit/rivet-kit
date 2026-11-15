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
      <div className={`hf-tabs rk-tabs ${className}`.trim()}>{children}</div>
    </TabContext.Provider>
  );
};

export const TabList: React.FC<{ className?: string; children?: React.ReactNode }> = ({
  className = "",
  children,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tabs = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>('button[role="tab"]:not([disabled])'),
    );
    const activeIdx = tabs.findIndex((t) => t === document.activeElement);
    if (activeIdx === -1) return;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = tabs[(activeIdx + 1) % tabs.length];
      next?.focus();
      next?.click();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = tabs[(activeIdx - 1 + tabs.length) % tabs.length];
      prev?.focus();
      prev?.click();
    } else if (e.key === "Home") {
      e.preventDefault();
      tabs[0]?.focus();
      tabs[0]?.click();
    } else if (e.key === "End") {
      e.preventDefault();
      tabs[tabs.length - 1]?.focus();
      tabs[tabs.length - 1]?.click();
    }
  };

  return (
    <div
      role="tablist"
      onKeyDown={handleKeyDown}
      className={`hf-tabs__list rk-tablist ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export interface TabProps extends BaseTabProps {
  className?: string;
  children?: React.ReactNode;
}

export const Tab: React.FC<TabProps> = ({ value, disabled = false, className = "", children }) => {
  const ctx = useTab();
  const isActive = ctx ? ctx.activeTab === value : false;

  return (
    <button
      type="button"
      role="tab"
      id={`tab-${value}`}
      aria-controls={`tabpanel-${value}`}
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      className={`hf-tabs__tab rk-tab ${isActive ? "hf-tabs__tab--active" : ""} ${disabled ? "hf-tabs__tab--disabled" : ""} ${className}`.trim()}
      onClick={() => !disabled && ctx?.selectTab(value)}
    >
      {children}
    </button>
  );
};

export const TabPanels: React.FC<{ className?: string; children?: React.ReactNode }> = ({
  className = "",
  children,
}) => {
  return <div className={`hf-tabs__panels rk-tabpanels ${className}`.trim()}>{children}</div>;
};

export interface TabPanelProps extends BaseTabPanelProps {
  className?: string;
  children?: React.ReactNode;
}

export const TabPanel: React.FC<TabPanelProps> = ({ value, className = "", children }) => {
  const ctx = useTab();
  if (ctx && ctx.activeTab !== value) return null;

  return (
    <div
      role="tabpanel"
      id={`tabpanel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      className={`hf-tabs__panel rk-tabpanel ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export default Tabs;
