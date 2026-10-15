/**
 * Contract specification for visual Divider separators across all framework adapters.
 */
export interface BaseDividerProps {
  /**
   * Alignment position of optional content within the divider track.
   * @default 'center'
   */
  align?: "left" | "center" | "right" | "top" | "bottom";
  /**
   * Layout direction of the divider rule ('horizontal' or 'vertical').
   * @default 'horizontal'
   */
  layout?: "horizontal" | "vertical";
  /**
   * Border stroke pattern of the divider line ('solid', 'dashed', 'dotted').
   * @default 'solid'
   */
  type?: "solid" | "dashed" | "dotted";
}
