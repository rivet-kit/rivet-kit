import type { ComponentSeverity } from "../theme/theme.types";

/**
 * Semantic severity levels supported by Toast notification banners.
 */
export type ToastSeverity = ComponentSeverity | "error";

/**
 * Active toast notification message payload.
 */
export interface ToastMessage {
  /**
   * Unique numeric identifier for the toast message.
   */
  id: number;
  /**
   * Semantic color severity level.
   */
  severity: ToastSeverity;
  /**
   * Bold summary headline text of the toast message.
   */
  summary?: string;
  /**
   * Secondary explanatory detail message text.
   */
  detail?: string;
  /**
   * Auto-dismissal timeout duration in milliseconds.
   * @default 3000
   */
  life?: number;
  /**
   * Whether the toast displays a manual close button.
   * @default true
   */
  closable?: boolean;
}

/**
 * Contract specification for Toast notification container hosts across all framework adapters.
 */
export interface BaseToastProps {
  /**
   * Screen viewport docking anchor position for floating toast messages.
   * @default 'top-right'
   */
  position?:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center"
    | "center";
}
