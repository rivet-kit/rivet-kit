import type { BaseColumnProps } from "@rivet-kit/core";
import type { JSX } from "solid-js";

export interface ColumnProps<TData = Record<string, unknown>> extends BaseColumnProps<
  TData,
  JSX.Element,
  JSX.Element
> {
  header?: JSX.Element;
  body?:
    | ((data: TData, context?: { field?: string; rowIndex: number }) => JSX.Element)
    | JSX.Element;
  class?: string;
  className?: string;
}

export function Column<TData = Record<string, unknown>>(_props: ColumnProps<TData>): JSX.Element {
  return null;
}

export const RkColumn = Column;
export default Column;
