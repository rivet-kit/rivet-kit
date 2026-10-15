import React, { useState } from "react";
import type { BaseDataTableProps } from "@rivet-kit/core";
import { Paginator } from "./Paginator";
import type { ColumnProps } from "./Column";

export { Column, type ColumnProps } from "./Column";
export { DataView, type DataViewProps } from "./DataView";

export interface DataTableProps<TData = Record<string, unknown>> extends BaseDataTableProps<TData> {
  className?: string;
  children?: React.ReactNode;
}

export const DataTable = <TData extends Record<string, unknown> = Record<string, unknown>>({
  value = [],
  paginator = false,
  rows = 10,
  stripedRows = false,
  className = "",
  children,
}: DataTableProps<TData>) => {
  const [first, setFirst] = useState(0);

  // Extract Column children
  const columns: ColumnProps<TData>[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.props) {
      columns.push(child.props as ColumnProps<TData>);
    }
  });

  const displayData = paginator ? value.slice(first, first + rows) : value;

  return (
    <div className={`hf-data-table-wrap ${className}`.trim()}>
      <table className={`hf-data-table ${stripedRows ? "hf-data-table--striped" : ""}`}>
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th key={col.field ?? idx}>{col.header ?? col.field}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayData.length === 0 ? (
            <tr className="hf-data-table__empty-row">
              <td colSpan={columns.length || 1}>No records found</td>
            </tr>
          ) : (
            displayData.map((row, rIdx) => {
              const rowKey = ((row as Record<string, React.Key>).id ?? rIdx) as React.Key;
              return (
                <tr key={rowKey}>
                  {columns.map((col, cIdx) => (
                    <td key={col.field ?? cIdx}>
                      {col.body
                        ? col.body(row)
                        : col.field
                          ? ((row as Record<string, React.ReactNode>)[col.field] ?? null)
                          : null}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
      {paginator && (
        <Paginator
          first={first}
          rows={rows}
          totalRecords={value.length}
          onPageChange={(e) => setFirst(e.first)}
        />
      )}
    </div>
  );
};

export default DataTable;
