export interface BaseBreadcrumbItem {
  label?: string;
  url?: string;
  route?: string;
  to?: string;
  icon?: string;
  disabled?: boolean;
}

export interface BaseBreadcrumbProps {
  model?: BaseBreadcrumbItem[];
  home?: BaseBreadcrumbItem;
}

export type BreadcrumbItem = BaseBreadcrumbItem;
