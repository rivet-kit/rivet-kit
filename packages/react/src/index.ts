/**
 * @rivet-kit/react — Universal React component library.
 *
 * Reusable UI primitives designed for multi-framework web applications
 * and server-driven SSG render engines without third-party vendor dependencies.
 */

import "./style.css";

// ─── Core UI Primitives ───────────────────────────────────────────────────────
export {
  Accordion,
  Accordion as RkAccordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from "./components/Accordion";
export type { AccordionProps, AccordionPanelProps, AccordionValue } from "./components/Accordion";

export { Avatar, Avatar as RkAvatar } from "./components/Avatar";
export type { AvatarProps } from "./components/Avatar";

export { Badge, Badge as RkBadge } from "./components/Badge";
export type { BadgeProps } from "./components/Badge";

export { PremiumBadge, PremiumBadge as RkPremiumBadge } from "./components/PremiumBadge";
export type { PremiumBadgeProps } from "./components/PremiumBadge";

export { Breadcrumb, Breadcrumb as RkBreadcrumb } from "./components/Breadcrumb";
export type { BreadcrumbProps, BreadcrumbItem } from "./components/Breadcrumb";

export { Button, Button as RkButton } from "./components/Button";
export type { ButtonProps } from "./components/Button";

export { Card, Card as RkCard } from "./components/Card";
export type { CardProps } from "./components/Card";

export { Carousel, Carousel as RkCarousel } from "./components/Carousel";
export type { CarouselProps } from "./components/Carousel";

export { Image, Image as RkImage } from "./components/Image";
export type { ImageProps } from "./components/Image";

export { Checkbox, Checkbox as RkCheckbox } from "./components/Checkbox";
export type { CheckboxProps } from "./components/Checkbox";

export { Chip, Chip as RkChip } from "./components/Chip";
export type { ChipProps } from "./components/Chip";

export { Column, Column as RkColumn } from "./components/Column";
export type { ColumnProps } from "./components/Column";

export { DataTable, DataTable as RkDataTable } from "./components/DataTable";
export type { DataTableProps } from "./components/DataTable";

export { DataView, DataView as RkDataView } from "./components/DataView";
export type { DataViewProps } from "./components/DataView";

export { Dialog, Dialog as RkDialog } from "./components/Dialog";
export type { DialogProps } from "./components/Dialog";

export { Divider, Divider as RkDivider } from "./components/Divider";
export type { DividerProps } from "./components/Divider";

export { Drawer, Drawer as RkDrawer } from "./components/Drawer";
export type { DrawerProps } from "./components/Drawer";

export { Fieldset, Fieldset as RkFieldset } from "./components/Fieldset";
export type { FieldsetProps } from "./components/Fieldset";

export { FloatLabel, FloatLabel as RkFloatLabel } from "./components/FloatLabel";
export type { FloatLabelProps } from "./components/FloatLabel";

export { InputNumber, InputNumber as RkInputNumber } from "./components/InputNumber";
export type { InputNumberProps } from "./components/InputNumber";

export { InputText, InputText as RkInputText } from "./components/InputText";
export type { InputTextProps } from "./components/InputText";

export { Knob, Knob as RkKnob } from "./components/Knob";
export type { KnobProps } from "./components/Knob";

export { Menu, Menu as RkMenu } from "./components/Menu";
export type { MenuProps, MenuItem } from "./components/Menu";

export { InlineMessage, InlineMessage as RkInlineMessage } from "./components/InlineMessage";
export type { InlineMessageProps } from "./components/InlineMessage";

export { Message, Message as RkMessage } from "./components/Message";
export type { MessageProps } from "./components/Message";

export { MultiSelect, MultiSelect as RkMultiSelect } from "./components/MultiSelect";
export type { MultiSelectProps } from "./components/MultiSelect";

export { Paginator, Paginator as RkPaginator } from "./components/Paginator";
export type { PaginatorProps } from "./components/Paginator";

export { Panel, Panel as RkPanel } from "./components/Panel";
export type { PanelProps } from "./components/Panel";

export { Password, Password as RkPassword } from "./components/Password";
export type { PasswordProps } from "./components/Password";

export { ProgressBar, ProgressBar as RkProgressBar } from "./components/ProgressBar";
export type { ProgressBarProps } from "./components/ProgressBar";

export {
  ProgressSpinner,
  ProgressSpinner as RkProgressSpinner,
  Spinner,
  Spinner as RkSpinner,
} from "./components/ProgressSpinner";
export type { ProgressSpinnerProps, SpinnerProps } from "./components/ProgressSpinner";

export { Skeleton, Skeleton as RkSkeleton } from "./components/Skeleton";
export type { SkeletonProps } from "./components/Skeleton";

export { RadioButton, RadioButton as RkRadioButton } from "./components/RadioButton";
export type { RadioButtonProps } from "./components/RadioButton";

export { Rating, Rating as RkRating } from "./components/Rating";
export type { RatingProps } from "./components/Rating";

export { Select, Select as RkSelect } from "./components/Select";
export type { SelectProps } from "./components/Select";

export { Slider, Slider as RkSlider } from "./components/Slider";
export type { SliderProps } from "./components/Slider";

export { Steps, Steps as RkSteps } from "./components/Steps";
export type { StepsProps, StepItem } from "./components/Steps";

export { Timeline, Timeline as RkTimeline } from "./components/Timeline";
export type { TimelineProps, TimelineEvent } from "./components/Timeline";

export { Tabs, Tabs as RkTabs, TabList, Tab, TabPanels, TabPanel } from "./components/Tabs";
export type { TabsProps, TabProps, TabPanelProps, TabValue } from "./components/Tabs";

export { Tag, Tag as RkTag } from "./components/Tag";
export type { TagProps } from "./components/Tag";

export { Textarea, Textarea as RkTextarea } from "./components/Textarea";
export type { TextareaProps } from "./components/Textarea";

export { Toast, Toast as RkToast, useToast, toastStore } from "./components/Toast";
export type { ToastProps, ToastMessage, ToastSeverity } from "./components/Toast";

export { ToggleSwitch, ToggleSwitch as RkToggleSwitch } from "./components/ToggleSwitch";
export type { ToggleSwitchProps } from "./components/ToggleSwitch";

export { Toolbar, Toolbar as RkToolbar } from "./components/Toolbar";
export type { ToolbarProps } from "./components/Toolbar";

// ─── Extended display & layout components ────────────────────────────────────
export { StatsCard, StatsCard as RkStatsCard } from "./components/StatsCard";
export type { StatsCardProps } from "./components/StatsCard";

export { AppNavbar, AppNavbar as RkNavbar, AppNavbar as RkAppNavbar } from "./components/AppNavbar";
export type { AppNavbarProps, AppNavbarLink, AppNavbarLocaleOption } from "./components/AppNavbar";

export { AppFooter, AppFooter as RkFooter, AppFooter as RkAppFooter } from "./components/AppFooter";
export type { AppFooterProps, AppFooterLink, AppFooterColumn } from "./components/AppFooter";

// ─── Utility & Icons ─────────────────────────────────────────────────────────
export { HfIcon, RkIcon, default as defaultIcon } from "./components/HfIcon";
export type { HfIconProps } from "./components/HfIcon";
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

// ─── Composables / Hooks ─────────────────────────────────────────────────────
export { useAppBreakpoints, APP_BREAKPOINTS } from "./composables/useAppBreakpoints";
export type { AppBreakpoints } from "./composables/useAppBreakpoints";

// ─── Theme ───────────────────────────────────────────────────────────────────
export { rivetPreset, default as defaultPreset } from "./theme/rivetPreset";

// ─── Universal Core Types ────────────────────────────────────────────────────
export type * from "@rivet-kit/core";
