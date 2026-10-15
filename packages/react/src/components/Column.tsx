import React from "react";
import type { BaseColumnProps } from "@rivet-kit/core";

export interface ColumnProps<TData = Record<string, unknown>> extends BaseColumnProps<
  TData,
  React.ReactNode,
  React.ReactNode
> {
  header?: React.ReactNode;
  body?: (data: TData) => React.ReactNode;
}

export const Column: React.FC<ColumnProps> = () => null;

export default Column;
