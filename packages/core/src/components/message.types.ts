import type { ComponentSeverity } from "../theme/theme.types";

/**
 * Contract specification for contextual Message alert banners across all framework adapters.
 */
export interface BaseMessageProps {
  /**
   * Semantic color theme of the alert box ('info', 'success', 'warn', 'danger', 'error').
   * @default 'info'
   */
  severity?: ComponentSeverity | "error";
  /**
   * Whether to render an interactive close button allowing users to dismiss the message.
   * @default false
   */
  closable?: boolean;
  /**
   * Custom icon glyph name overriding the default severity status icon.
   */
  icon?: string;
}
