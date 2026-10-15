/**
 * Contract specification for circular ProgressSpinner loading indicators across all framework adapters.
 */
export interface BaseProgressSpinnerProps {
  /**
   * SVG stroke width thickness of the spinning circular track.
   * @default 2
   */
  strokeWidth?: string | number;
  /**
   * Background SVG fill color of the spinner canvas circle.
   */
  fill?: string;
  /**
   * CSS animation duration timing for a full revolution loop (e.g. '2s').
   * @default '2s'
   */
  animationDuration?: string;
}
