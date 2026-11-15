import React from "react";
import type { BaseColumnProps } from "@rivet-kit/core";

export interface ColumnProps<TData = Record<string, unknown>> extends BaseColumnProps<
  TData,
  React.ReactNode,
  React.ReactNode
> {
  header?: React.ReactNode;
  body?:
    | ((data: TData, context?: { field?: string; rowIndex: number }) => React.ReactNode)
    | React.ReactNode;
  filter?:
    | React.ReactNode
    | ((props: {
        filterCallback: (value: unknown) => void;
        closeMenu: () => void;
      }) => React.ReactNode);
  showFilterMenu?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export const Column = <TData = Record<string, unknown>,>(
  _props: ColumnProps<TData>,
): React.ReactNode => null;

export default Column;
