import React, { useState } from "react";
import type { BaseColumnProps, BaseDataTableProps } from "@rivet-kit/core";
import { Paginator } from "./Menu";

export interface ColumnProps extends BaseColumnProps {
  header?: React.ReactNode;
  body?: (data: any) => React.ReactNode;
}

export const Column: React.FC<ColumnProps> = () => null;

export interface DataTableProps extends BaseDataTableProps {
  className?: string;
  children?: React.ReactNode;
}

export const DataTable: React.FC<DataTableProps> = ({
  value = [],
  paginator = false,
  rows = 10,
  stripedRows = false,
  className = "",
  children,
}) => {
  const [first, setFirst] = useState(0);

  // Extract Column children
  const columns: ColumnProps[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.props) {
      columns.push(child.props as ColumnProps);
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
            displayData.map((row, rIdx) => (
              <tr key={row.id ?? rIdx}>
                {columns.map((col, cIdx) => (
                  <td key={col.field ?? cIdx}>
                    {col.body ? col.body(row) : col.field ? row[col.field] : null}
                  </td>
                ))}
              </tr>
            ))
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

export interface DataViewProps {
  value?: any[];
  layout?: "list" | "grid";
  itemTemplate?: (item: any) => React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export const DataView: React.FC<DataViewProps> = ({
  value = [],
  layout = "list",
  itemTemplate,
  className = "",
  children,
}) => {
  return (
    <div
      className={`rk-dataview ${
        layout === "grid"
          ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          : "flex flex-col gap-3"
      } ${className}`.trim()}
    >
      {value.map((item, idx) => (
        <React.Fragment key={item.id ?? idx}>
          {itemTemplate ? itemTemplate(item) : children}
        </React.Fragment>
      ))}
    </div>
  );
};

export default DataTable;
