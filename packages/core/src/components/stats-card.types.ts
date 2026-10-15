/**
 * Contract specification for numerical key performance indicator StatsCard components.
 */
export interface BaseStatsCardProps {
  /**
   * Explanatory metric label or title displayed above or below the value.
   */
  label: string;
  /**
   * Main statistical metric number or formatted string value.
   */
  value: number | string;
  /**
   * Icon glyph name displayed alongside the metric value.
   */
  icon?: string;
  /**
   * Semantic highlight accent color ('default', 'green', 'amber', 'red').
   * @default 'default'
   */
  color?: "default" | "green" | "amber" | "red";
  /**
   * Whether to apply prominent glowing or accent container borders.
   * @default false
   */
  highlight?: boolean;
}
