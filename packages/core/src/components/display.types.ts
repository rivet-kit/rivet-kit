export type SeverityLevel =
  | "info"
  | "success"
  | "warn"
  | "danger"
  | "secondary"
  | "contrast"
  | string;

export interface BaseBadgeProps {
  value?: string | number;
  severity?: SeverityLevel;
  size?: "small" | "large" | "xlarge" | string;
}

export interface BaseCardProps {
  title?: any;
  subTitle?: any;
  subtitle?: any;
  header?: any;
  footer?: any;
}

export interface BaseAvatarProps {
  label?: string;
  icon?: string;
  image?: string;
  size?: "normal" | "large" | "xlarge" | string;
  shape?: "square" | "circle";
}

export interface BaseTagProps {
  value?: string;
  severity?: "success" | "info" | "warn" | "danger" | "secondary" | "contrast" | string;
  rounded?: boolean;
  icon?: string;
}

export interface BaseChipProps {
  label?: string;
  icon?: string;
  image?: string;
  removable?: boolean;
}

export interface BaseDividerProps {
  align?: "left" | "center" | "right" | "top" | "bottom";
  layout?: "horizontal" | "vertical";
  type?: "solid" | "dashed" | "dotted";
}

export interface BaseDialogProps {
  visible?: boolean;
  header?: any;
  footer?: any;
  modal?: boolean;
  closable?: boolean;
}

export interface BaseDrawerProps {
  visible?: boolean;
  position?: "left" | "right" | "top" | "bottom";
  modal?: boolean;
}

export type ToastSeverity = "success" | "info" | "warn" | "error";

export interface ToastMessage {
  id: number;
  severity: ToastSeverity;
  summary?: string;
  detail?: string;
  life?: number;
}

export interface BaseToastProps {
  position?:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center"
    | "center";
}

export interface BaseMessageProps {
  severity?: "success" | "info" | "warn" | "error" | "secondary" | "contrast" | string;
  closable?: boolean;
  icon?: string;
}

export interface BaseInlineMessageProps {
  severity?: "success" | "info" | "warn" | "error" | string;
  icon?: string;
}

export interface BaseProgressBarProps {
  value?: number;
  showValue?: boolean;
  mode?: "determinate" | "indeterminate";
}

export interface BaseProgressSpinnerProps {
  strokeWidth?: string | number;
  fill?: string;
  animationDuration?: string;
}

export interface BaseSkeletonProps {
  shape?: "rectangle" | "circle";
  size?: string;
  width?: string;
  height?: string;
  borderRadius?: string;
  animation?: "wave" | "none";
}

export interface BaseStatsCardProps {
  label: string;
  value: number | string;
  icon?: string;
  color?: "default" | "green" | "amber" | "red";
  highlight?: boolean;
}

export interface BasePremiumBadgeProps {
  label?: string;
  icon?: string;
  size?: "sm" | "md" | "lg" | string;
  isPremium?: boolean;
}

export interface BasePanelProps {
  header?: any;
  toggleable?: boolean;
  collapsed?: boolean;
}

export interface BaseFieldsetProps {
  legend?: any;
  toggleable?: boolean;
  collapsed?: boolean;
}

export interface BaseFloatLabelProps {
  variant?: "over" | "in" | "on";
}

export interface BaseImageProps {
  src?: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
  preview?: boolean;
}
