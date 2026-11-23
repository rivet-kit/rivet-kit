/**
 * @rivet-kit/vue3 — Universal Vue 3 component library.
 *
 * Reusable UI primitives designed for multi-framework web applications
 * and server-driven SSG render engines without third-party vendor dependencies.
 */

import "./style.css";

export { installRivetKit, useToast, toastStore } from "./compat";

export {
  Accordion,
  Accordion as RkAccordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
  Avatar,
  Avatar as RkAvatar,
  Badge,
  Badge as RkBadge,
  Breadcrumb,
  Breadcrumb as RkBreadcrumb,
  Button,
  Button as RkButton,
  Card,
  Card as RkCard,
  Carousel,
  Carousel as RkCarousel,
  Checkbox,
  Checkbox as RkCheckbox,
  Chip,
  Chip as RkChip,
  Column,
  Column as RkColumn,
  DataTable,
  DataTable as RkDataTable,
  DataView,
  DataView as RkDataView,
  Dialog,
  Dialog as RkDialog,
  Divider,
  Divider as RkDivider,
  Drawer,
  Drawer as RkDrawer,
  Fieldset,
  Fieldset as RkFieldset,
  FloatLabel,
  FloatLabel as RkFloatLabel,
  Image,
  Image as RkImage,
  InlineMessage,
  InlineMessage as RkInlineMessage,
  InputNumber,
  InputNumber as RkInputNumber,
  InputText,
  InputText as RkInputText,
  Knob,
  Knob as RkKnob,
  Menu,
  Menu as RkMenu,
  Message,
  Message as RkMessage,
  MultiSelect,
  MultiSelect as RkMultiSelect,
  Paginator,
  Paginator as RkPaginator,
  Panel,
  Panel as RkPanel,
  Password,
  Password as RkPassword,
  ProgressBar,
  ProgressBar as RkProgressBar,
  ProgressSpinner,
  ProgressSpinner as RkProgressSpinner,
  ProgressSpinner as Spinner,
  ProgressSpinner as RkSpinner,
  RadioButton,
  RadioButton as RkRadioButton,
  Rating,
  Rating as RkRating,
  Select,
  Select as RkSelect,
  Skeleton,
  Skeleton as RkSkeleton,
  Slider,
  Slider as RkSlider,
  Steps,
  Steps as RkSteps,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tabs as RkTabs,
  Tag,
  Tag as RkTag,
  Textarea,
  Textarea as RkTextarea,
  Timeline,
  Timeline as RkTimeline,
  Toast,
  Toast as RkToast,
  ToggleSwitch,
  ToggleSwitch as RkToggleSwitch,
  Toolbar,
  Toolbar as RkToolbar,
} from "./compat";

// ─── Extended display & layout components ────────────────────────────────────
export { default as PremiumBadge, default as RkPremiumBadge } from "./components/PremiumBadge.vue";
export { default as StatsCard, default as RkStatsCard } from "./components/StatsCard.vue";
export {
  default as AppNavbar,
  default as RkNavbar,
  default as RkAppNavbar,
} from "./components/AppNavbar.vue";
export type { AppNavbarLink, AppNavbarLocaleOption } from "./components/AppNavbar.vue";
export {
  default as AppFooter,
  default as RkFooter,
  default as RkAppFooter,
} from "./components/AppFooter.vue";
export type { AppFooterLink, AppFooterColumn } from "./components/AppFooter.vue";

// ─── Utility ─────────────────────────────────────────────────────────────────
export { default as HfIcon, default as RkIcon } from "./components/HfIcon.vue";
export type { IconName, IconToken } from "./icons/icon.types";
export {
  tokenToName,
  registerIcon,
  registerIcons,
  unregisterIcon,
  clearCustomIcons,
  getRegisteredIcon,
  isSvgPath,
} from "./icons/iconRegistry";
export {
  BUILTIN_GLYPHS,
  getGlyph,
  lockBodyScroll,
  unlockBodyScroll,
  resetBodyScrollLock,
  getScrollLockCount,
  trapFocus,
  initFocus,
  restoreFocus,
} from "@rivet-kit/core";

// ─── Composables ────────────────────────────────────────────────────────────
export { useAppBreakpoints, APP_BREAKPOINTS } from "./composables/useAppBreakpoints";
export type { AppBreakpoints } from "./composables/useAppBreakpoints";
export { useSort } from "./composables/useSort";
export type { SortOrder, UseSortReturn } from "./composables/useSort";
export { useFilter } from "./composables/useFilter";
export type { UseFilterReturn } from "./composables/useFilter";
export { usePagination } from "./composables/usePagination";
export type { UsePaginationReturn } from "./composables/usePagination";

// ─── Theme ───────────────────────────────────────────────────────────────────
export { rivetPreset, default as defaultPreset } from "./theme/rivetPreset";

// ─── Universal Core Types ────────────────────────────────────────────────────
export type * from "@rivet-kit/core";
