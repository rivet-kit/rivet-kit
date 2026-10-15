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
      className={`rk-dataview ${
        layout === "grid"
          ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          : "flex flex-col gap-3"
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
