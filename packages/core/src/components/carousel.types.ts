export interface BaseCarouselProps<TItem = unknown> {
  value?: TItem[];
  numVisible?: number;
  numScroll?: number;
  circular?: boolean;
  autoplayInterval?: number;
}

export type CarouselProps = BaseCarouselProps;
