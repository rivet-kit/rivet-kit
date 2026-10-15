import React from "react";
import type { BasePaginatorProps } from "@rivet-kit/core";

export interface PaginatorProps extends BasePaginatorProps {
  onPageChange?: (event: { first: number; rows: number; page: number }) => void;
  className?: string;
}

export const Paginator: React.FC<PaginatorProps> = ({
  first = 0,
  rows = 10,
  totalRecords = 0,
  onPageChange,
  className = "",
}) => {
  const pageCount = Math.ceil(totalRecords / (rows || 1)) || 1;
  const currentPage = Math.floor(first / (rows || 1));

  const changePage = (p: number) => {
    if (p < 0 || p >= pageCount) return;
    onPageChange?.({ first: p * rows, rows, page: p });
  };

  return (
    <div className={`hf-paginator flex items-center justify-center gap-1 my-3 ${className}`.trim()}>
      <button
        type="button"
        disabled={currentPage === 0}
        onClick={() => changePage(currentPage - 1)}
        className="hf-paginator__step px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs disabled:opacity-40 cursor-pointer"
      >
        ‹ Prev
      </button>
      <span className="text-xs text-gray-500 px-3">
        Page {currentPage + 1} of {pageCount}
      </span>
      <button
        type="button"
        disabled={currentPage >= pageCount - 1}
        onClick={() => changePage(currentPage + 1)}
        className="hf-paginator__step px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs disabled:opacity-40 cursor-pointer"
      >
        Next ›
      </button>
    </div>
  );
};

export default Paginator;
