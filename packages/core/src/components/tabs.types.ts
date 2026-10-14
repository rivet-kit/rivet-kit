export type TabValue = string | number;

export interface BaseTabsProps {
  value?: TabValue;
  modelValue?: TabValue;
  defaultValue?: TabValue;
}

export interface BaseTabProps {
  value: TabValue;
  disabled?: boolean;
}

export interface BaseTabListProps {}

export interface BaseTabPanelsProps {}

export interface BaseTabPanelProps {
  value: TabValue;
}
