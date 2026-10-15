import type { ComponentSeverity } from "../theme/theme.types";

/**
 * Contract specification for Tag status badge components across all framework adapters.
 */
export interface BaseTagProps {
  /**
   * Text label value rendered inside the tag.
   */
  value?: string;
  /**
   * Semantic color theme of the tag indicator.
   * @default 'primary'
   */
  severity?: ComponentSeverity;
  /**
   * Whether the tag corners are fully pill-rounded.
   * @default false
   */
  rounded?: boolean;
  /**
   * Name of an icon glyph displayed alongside the tag value.
   */
  icon?: string;
}
