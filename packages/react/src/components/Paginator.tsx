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
    <div className={`hf-paginator rk-paginator ${className}`.trim()}>
      <button
        type="button"
        disabled={currentPage === 0}
        onClick={() => changePage(currentPage - 1)}
        className="hf-paginator__btn hf-paginator__prev"
      >
        ‹ Prev
      </button>
      <span className="hf-paginator__current">
        Page {currentPage + 1} of {pageCount}
      </span>
      <button
        type="button"
        disabled={currentPage >= pageCount - 1}
        onClick={() => changePage(currentPage + 1)}
        className="hf-paginator__btn hf-paginator__next"
      >
        Next ›
      </button>
    </div>
  );
};

export default Paginator;
