import React from "react";
import type { BaseColumnProps } from "@rivet-kit/core";

export interface ColumnProps<TData = any> extends BaseColumnProps<
  TData,
  React.ReactNode,
  React.ReactNode
> {
  header?: React.ReactNode;
  body?: (data: TData) => React.ReactNode;
}

export const Column = <TData = any,>(_props: ColumnProps<TData>): React.ReactNode => null;

export default Column;
