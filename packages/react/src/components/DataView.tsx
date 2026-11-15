import React from "react";
import type { BaseDataViewProps } from "@rivet-kit/core";

export interface DataViewProps<TItem = Record<string, unknown>> extends BaseDataViewProps<TItem> {
  itemTemplate?: (item: TItem) => React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export const DataView = <TItem extends Record<string, unknown> = Record<string, unknown>>({
  value = [],
  layout = "list",
  itemTemplate,
  className = "",
  children,
}: DataViewProps<TItem>) => {
  return (
    <div
      className={`hf-dataview rk-dataview ${
        layout === "grid" ? "hf-dataview--grid" : "hf-dataview--list"
      } ${className}`.trim()}
    >
      {value.map((item, idx) => {
        const itemKey = ((item as Record<string, React.Key>).id ?? idx) as React.Key;
        return (
          <React.Fragment key={itemKey}>
            {itemTemplate ? itemTemplate(item) : children}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default DataView;
