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
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Carousel,
  Checkbox,
  Chip,
  Column,
  DataTable,
  DataView,
  Dialog,
  Divider,
  Drawer,
  Fieldset,
  FloatLabel,
  Image,
  InlineMessage,
  InputNumber,
  InputText,
  Knob,
  Menu,
  Message,
  MultiSelect,
  Paginator,
  Panel,
  Password,
  ProgressBar,
  ProgressSpinner,
  RadioButton,
  Rating,
  Select,
  Skeleton,
  Slider,
  Steps,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tag,
  Textarea,
  Timeline,
  Toast,
  ToggleSwitch,
  Toolbar,
} from "./compat";

// ─── Extended display & layout components ────────────────────────────────────
export { default as PremiumBadge } from "./components/PremiumBadge.vue";
export { default as StatsCard } from "./components/StatsCard.vue";
export { default as AppNavbar } from "./components/AppNavbar.vue";
export type { AppNavbarLink, AppNavbarLocaleOption } from "./components/AppNavbar.vue";
export { default as AppFooter } from "./components/AppFooter.vue";
export type { AppFooterLink, AppFooterColumn } from "./components/AppFooter.vue";

// ─── Utility ─────────────────────────────────────────────────────────────────
export { default as HfIcon } from "./components/HfIcon.vue";
export { default as RkIcon } from "./components/HfIcon.vue";
export type { IconName, IconToken } from "./icons/icon.types";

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
