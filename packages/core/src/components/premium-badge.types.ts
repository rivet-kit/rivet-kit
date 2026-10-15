/**
 * Contract specification for PremiumBadge pro status badges across all framework adapters.
 */
export interface BasePremiumBadgeProps {
  /**
   * Text label content displayed inside the premium badge.
   * @default 'PRO'
   */
  label?: string;
  /**
   * Icon glyph name displayed alongside the premium label.
   */
  icon?: string;
  /**
   * Size scale of the premium badge.
   * @default 'md'
   */
  size?: "sm" | "md" | "lg" | string;
  /**
   * Whether the active state is premium (enabling golden/gradient styles).
   * @default true
   */
  isPremium?: boolean;
}
