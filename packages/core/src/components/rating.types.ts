/**
 * Contract specification for Star Rating components across all framework adapters.
 */
export interface BaseRatingProps {
  /**
   * Total number of star rating icons to display.
   * @default 5
   */
  stars?: number;
  /**
   * Whether to display a cancel button that clears the selected rating value to null/zero.
   * @default true
   */
  cancel?: boolean;
  /**
   * Whether the rating is in read-only presentation mode.
   * @default false
   */
  readonly?: boolean;
  /**
   * Whether the rating component is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
}
