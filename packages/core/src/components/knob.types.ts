/**
 * Contract specification for circular Knob input controls across all framework adapters.
 */
export interface BaseKnobProps {
  /**
   * Minimum value bound of the circular dial.
   * @default 0
   */
  min?: number;
  /**
   * Maximum value bound of the circular dial.
   * @default 100
   */
  max?: number;
  /**
   * Step increment between values.
   * @default 1
   */
  step?: number;
  /**
   * Pixel diameter of the circular knob dial.
   * @default 100
   */
  size?: number;
  /**
   * Width stroke thickness of the circular arc track.
   * @default 14
   */
  strokeWidth?: number;
  /**
   * CSS color string of the active filled arc.
   */
  valueColor?: string;
  /**
   * CSS color string of the background range arc.
   */
  rangeColor?: string;
  /**
   * CSS color string of the centered text label.
   */
  textColor?: string;
  /**
   * Template string format for centered text display (e.g. '{value}%').
   */
  valueTemplate?: string;
  /**
   * Whether the knob is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether the knob is in read-only presentation mode.
   * @default false
   */
  readonly?: boolean;
}
