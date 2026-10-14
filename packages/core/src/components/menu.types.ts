export interface MenuItemCommandEvent<TItem = BaseMenuItem> {
  originalEvent?: unknown;
  item?: TItem;
}

export interface BaseMenuItem {
  label?: string;
  icon?: string;
  url?: string;
  to?: string;
  command?: (event?: MenuItemCommandEvent) => void;
  disabled?: boolean;
  separator?: boolean;
  items?: BaseMenuItem[];
}

export interface BaseMenuProps {
  model?: BaseMenuItem[];
  popup?: boolean;
}

export type MenuItem = BaseMenuItem;
