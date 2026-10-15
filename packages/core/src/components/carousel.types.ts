/**
 * Contract specification for Carousel slide show components across all framework adapters.
 *
 * @template TItem The item data record type.
 */
export interface BaseCarouselProps<TItem = unknown> {
  /**
   * Collection array of items displayed across carousel slides.
   */
  value?: TItem[];
  /**
   * Number of visible slide items presented concurrently in viewport.
   * @default 1
   */
  numVisible?: number;
  /**
   * Number of slide items to advance upon scroll or next/prev action.
   * @default 1
   */
  numScroll?: number;
  /**
   * Whether slide navigation loops infinitely from last item back to first.
   * @default false
   */
  circular?: boolean;
  /**
   * Time interval in milliseconds between automated slide transitions (0 to disable autoplay).
   * @default 0
   */
  autoplayInterval?: number;
}

/**
 * Convenience alias for BaseCarouselProps.
 */
export type CarouselProps = BaseCarouselProps;
