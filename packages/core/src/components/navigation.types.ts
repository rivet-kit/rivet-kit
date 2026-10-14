export interface AppNavbarLink {
  label: string;
  to?: string;
  href?: string;
  active?: boolean;
}

export interface AppNavbarLocaleOption {
  label: string;
  value: string;
}

export interface BaseAppNavbarProps {
  homeTo: string;
  links?: AppNavbarLink[];
  locale: string;
  localeOptions: AppNavbarLocaleOption[];
  localeAriaLabel: string;
  themeIcon: string;
  themeLabel: string;
  brandName?: string;
  logoSrc?: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  compactMobile?: boolean;
}

export interface AppFooterLink {
  label: string;
  disabled?: boolean;
  onSelect: () => void;
  to?: string;
  href?: string;
}

export interface AppFooterColumn {
  title: string;
  links: AppFooterLink[];
}

export interface BaseAppFooterProps {
  appName: string;
  tagline: string;
  logoSrc?: string;
  columns: AppFooterColumn[];
  newsletterTitle: string;
  newsletterPlaceholder: string;
  newsletterCta: string;
  newsletterSubmittingLabel: string;
  newsletterEmail: string;
  isNewsletterSubmitting?: boolean;
  copyrightText: string;
  socialInstagramLabel: string;
  socialGithubLabel: string;
  appVersion?: string;
}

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

export interface BaseTabPanelProps {
  value: TabValue;
}

export type AccordionValue = string | number;

export interface BaseAccordionProps {
  value?: AccordionValue | AccordionValue[];
  multiple?: boolean;
}

export interface BaseAccordionPanelProps {
  value: AccordionValue;
  disabled?: boolean;
}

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

export interface BaseMenuItem {
  label?: string;
  icon?: string;
  url?: string;
  to?: string;
  command?: (event?: any) => void;
  disabled?: boolean;
  separator?: boolean;
  items?: BaseMenuItem[];
}

export interface BaseMenuProps {
  model?: BaseMenuItem[];
  popup?: boolean;
}

export interface BasePaginatorProps {
  rows?: number;
  totalRecords?: number;
  first?: number;
  pageLinkSize?: number;
  rowsPerPageOptions?: number[];
  prevLabel?: string;
  nextLabel?: string;
  label?: string;
}

export interface BaseStepItem {
  label?: string;
}

export interface BaseStepsProps {
  model?: BaseStepItem[];
  activeIndex?: number;
  activeStep?: number;
  readonly?: boolean;
}

export interface BaseTimelineItem {
  status?: string;
  date?: string;
  icon?: string;
  color?: string;
  image?: string;
  [key: string]: any;
}

export interface BaseTimelineProps {
  value?: BaseTimelineItem[];
  align?: "left" | "right" | "top" | "bottom" | "alternate";
  layout?: "vertical" | "horizontal";
}

export interface BaseToolbarProps {}

export type BreadcrumbItem = BaseBreadcrumbItem;
export type MenuItem = BaseMenuItem;
export type StepItem = BaseStepItem;
export type TimelineItem = BaseTimelineItem;
