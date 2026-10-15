/**
 * Data item representing an event node in a Timeline component.
 */
export interface BaseTimelineItem {
  /**
   * Title or status label for this event.
   */
  status?: string;
  /**
   * Timestamp or human-readable date string.
   */
  date?: string;
  /**
   * Icon glyph name displayed within the timeline event marker.
   */
  icon?: string;
  /**
   * CSS color string used to highlight the event marker.
   */
  color?: string;
  /**
   * Optional image URL associated with the event.
   */
  image?: string;
  [key: string]: unknown;
}

/**
 * Contract specification for Timeline chronological event displays across all framework adapters.
 *
 * @template TItem The timeline event item model shape.
 */
export interface BaseTimelineProps<TItem = BaseTimelineItem> {
  /**
   * Array of chronological timeline events.
   */
  value?: TItem[];
  /**
   * Alignment position of the timeline track and content markers ('left', 'right', 'top', 'bottom', 'alternate').
   * @default 'left'
   */
  align?: "left" | "right" | "top" | "bottom" | "alternate";
  /**
   * Axis direction of the timeline layout ('vertical' or 'horizontal').
   * @default 'vertical'
   */
  layout?: "vertical" | "horizontal";
}

/**
 * Convenience alias for BaseTimelineItem.
 */
export type TimelineItem = BaseTimelineItem;
