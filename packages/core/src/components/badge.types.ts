import type { ComponentSeverity, ComponentSize } from "../theme/theme.types";

/**
 * Semantic severity levels supported by Badge components.
 */
export type SeverityLevel = ComponentSeverity | "error";

/**
 * Contract specification for Badge components across all framework adapters.
 */
export interface BaseBadgeProps {
  /**
   * Value or count text displayed inside the badge.
   */
  value?: string | number;
  /**
   * Semantic color theme for the badge indicator.
   * @default 'info'
   */
  severity?: SeverityLevel;
  /**
   * Sizing scale of the badge.
   * @default 'md'
   */
  size?: ComponentSize | "small" | "normal" | "large" | "xlarge";
  /**
   * Render as a compact status dot without text.
   * @default false
   */
  dot?: boolean;
  /**
   * Render with fully rounded pill border radius.
   * @default false
   */
  pill?: boolean;
}
