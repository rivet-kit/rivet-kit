import type { ComponentSeverity } from "../theme/theme.types";

/**
 * Contract specification for inline micro-feedback Message indicators across all framework adapters.
 */
export interface BaseInlineMessageProps {
  /**
   * Semantic color severity level ('info', 'success', 'warn', 'danger', 'error').
   * @default 'info'
   */
  severity?: ComponentSeverity | "error";
  /**
   * Custom icon glyph name overriding the default severity status icon.
   */
  icon?: string;
}
