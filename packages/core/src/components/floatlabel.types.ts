/**
 * Contract specification for FloatLabel wrapping containers across all framework adapters.
 */
export interface BaseFloatLabelProps {
  /**
   * Visual positioning variant of the floating label relative to the input border ('over', 'in', 'on').
   * @default 'in'
   */
  variant?: "over" | "in" | "on";
}
