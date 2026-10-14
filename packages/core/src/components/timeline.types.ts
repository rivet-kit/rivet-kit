export interface BaseTimelineItem {
  status?: string;
  date?: string;
  icon?: string;
  color?: string;
  image?: string;
  [key: string]: unknown;
}

export interface BaseTimelineProps<TItem = BaseTimelineItem> {
  value?: TItem[];
  align?: "left" | "right" | "top" | "bottom" | "alternate";
  layout?: "vertical" | "horizontal";
}

export type TimelineItem = BaseTimelineItem;
