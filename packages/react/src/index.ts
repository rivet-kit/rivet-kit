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
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from "./components/Accordion";
export type { AccordionProps, AccordionPanelProps, AccordionValue } from "./components/Accordion";

export { Avatar } from "./components/Avatar";
export type { AvatarProps } from "./components/Avatar";

export { Badge } from "./components/Badge";
export type { BadgeProps } from "./components/Badge";

export { PremiumBadge } from "./components/PremiumBadge";
export type { PremiumBadgeProps } from "./components/PremiumBadge";

export { Breadcrumb } from "./components/Breadcrumb";
export type { BreadcrumbProps, BreadcrumbItem } from "./components/Breadcrumb";

export { Button } from "./components/Button";
export type { ButtonProps } from "./components/Button";

export { Card } from "./components/Card";
export type { CardProps } from "./components/Card";

export { Carousel } from "./components/Carousel";
export type { CarouselProps } from "./components/Carousel";

export { Image } from "./components/Image";
export type { ImageProps } from "./components/Image";

export { Checkbox } from "./components/Checkbox";
export type { CheckboxProps } from "./components/Checkbox";

export { Chip } from "./components/Chip";
export type { ChipProps } from "./components/Chip";

export { Column } from "./components/Column";
export type { ColumnProps } from "./components/Column";

export { DataTable } from "./components/DataTable";
export type { DataTableProps } from "./components/DataTable";

export { DataView } from "./components/DataView";
export type { DataViewProps } from "./components/DataView";

export { Dialog } from "./components/Dialog";
export type { DialogProps } from "./components/Dialog";

export { Divider } from "./components/Divider";
export type { DividerProps } from "./components/Divider";

export { Drawer } from "./components/Drawer";
export type { DrawerProps } from "./components/Drawer";

export { Fieldset } from "./components/Fieldset";
export type { FieldsetProps } from "./components/Fieldset";

export { FloatLabel } from "./components/FloatLabel";
export type { FloatLabelProps } from "./components/FloatLabel";

export { InputNumber } from "./components/InputNumber";
export type { InputNumberProps } from "./components/InputNumber";

export { InputText } from "./components/InputText";
export type { InputTextProps } from "./components/InputText";

export { Knob } from "./components/Knob";
export type { KnobProps } from "./components/Knob";

export { Menu } from "./components/Menu";
export type { MenuProps, MenuItem } from "./components/Menu";

export { InlineMessage } from "./components/InlineMessage";
export type { InlineMessageProps } from "./components/InlineMessage";

export { Message } from "./components/Message";
export type { MessageProps } from "./components/Message";

export { MultiSelect } from "./components/MultiSelect";
export type { MultiSelectProps } from "./components/MultiSelect";

export { Paginator } from "./components/Paginator";
export type { PaginatorProps } from "./components/Paginator";

export { Panel } from "./components/Panel";
export type { PanelProps } from "./components/Panel";

export { Password } from "./components/Password";
export type { PasswordProps } from "./components/Password";

export { ProgressBar } from "./components/ProgressBar";
export type { ProgressBarProps } from "./components/ProgressBar";

export { ProgressSpinner, Spinner } from "./components/ProgressSpinner";
export type { ProgressSpinnerProps, SpinnerProps } from "./components/ProgressSpinner";

export { Skeleton } from "./components/Skeleton";
export type { SkeletonProps } from "./components/Skeleton";

export { RadioButton } from "./components/RadioButton";
export type { RadioButtonProps } from "./components/RadioButton";

export { Rating } from "./components/Rating";
export type { RatingProps } from "./components/Rating";

export { Select } from "./components/Select";
export type { SelectProps } from "./components/Select";

export { Slider } from "./components/Slider";
export type { SliderProps } from "./components/Slider";

export { Steps } from "./components/Steps";
export type { StepsProps, StepItem } from "./components/Steps";

export { Timeline } from "./components/Timeline";
export type { TimelineProps, TimelineEvent } from "./components/Timeline";

export { Tabs, TabList, Tab, TabPanels, TabPanel } from "./components/Tabs";
export type { TabsProps, TabProps, TabPanelProps, TabValue } from "./components/Tabs";

export { Tag } from "./components/Tag";
export type { TagProps } from "./components/Tag";

export { Textarea } from "./components/Textarea";
export type { TextareaProps } from "./components/Textarea";

export { Toast, useToast, toastStore } from "./components/Toast";
export type { ToastProps, ToastMessage, ToastSeverity } from "./components/Toast";

export { ToggleSwitch } from "./components/ToggleSwitch";
export type { ToggleSwitchProps } from "./components/ToggleSwitch";

export { Toolbar } from "./components/Toolbar";
export type { ToolbarProps } from "./components/Toolbar";

// ─── Extended display & layout components ────────────────────────────────────
export { StatsCard } from "./components/StatsCard";
export type { StatsCardProps } from "./components/StatsCard";

export { AppNavbar } from "./components/AppNavbar";
export type { AppNavbarProps, AppNavbarLink, AppNavbarLocaleOption } from "./components/AppNavbar";

export { AppFooter } from "./components/AppFooter";
export type { AppFooterProps, AppFooterLink, AppFooterColumn } from "./components/AppFooter";

// ─── Utility & Icons ─────────────────────────────────────────────────────────
export { HfIcon, RkIcon, default as defaultIcon } from "./components/HfIcon";
export type { HfIconProps } from "./components/HfIcon";
export type { IconName, IconToken } from "./icons/icon.types";

// ─── Composables / Hooks ─────────────────────────────────────────────────────
export { useAppBreakpoints, APP_BREAKPOINTS } from "./composables/useAppBreakpoints";
export type { AppBreakpoints } from "./composables/useAppBreakpoints";

// ─── Theme ───────────────────────────────────────────────────────────────────
export { rivetPreset, default as defaultPreset } from "./theme/rivetPreset";

// ─── Universal Core Types ────────────────────────────────────────────────────
export type * from "@rivet-kit/core";
