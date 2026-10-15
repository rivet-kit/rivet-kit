/**
 * Contract specification for Chip and Tag token components across all framework adapters.
 */
export interface BaseChipProps {
  /**
   * Text label content displayed inside the chip.
   */
  label?: string;
  /**
   * Name of an icon glyph to display alongside the label.
   */
  icon?: string;
  /**
   * Image URL to display as a miniature avatar within the chip.
   */
  image?: string;
  /**
   * Whether the chip includes an interactive removal/close trigger.
   * @default false
   */
  removable?: boolean;
}
