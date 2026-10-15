/**
 * Contract specification for Slider range controls across all framework adapters.
 */
export interface BaseSliderProps {
  /**
   * Minimum permitted value for the slider track.
   * @default 0
   */
  min?: number;
  /**
   * Maximum permitted value for the slider track.
   * @default 100
   */
  max?: number;
  /**
   * Step increment between valid slider positions.
   * @default 1
   */
  step?: number;
  /**
   * Whether the slider controls a two-point range [start, end].
   * @default false
   */
  range?: boolean;
  /**
   * Whether the slider is disabled and non-interactive.
   * @default false
   */
  disabled?: boolean;
  /**
   * Geometric layout orientation of the slider track.
   * @default 'horizontal'
   */
  orientation?: "horizontal" | "vertical";
}
