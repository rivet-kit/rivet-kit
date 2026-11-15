import type { BasePaginatorProps } from "@rivet-kit/core";
import type { Component } from "solid-js";

export interface PaginatorProps extends BasePaginatorProps {
  id?: string;
  onPageChange?: (event: { first: number; rows: number; page: number }) => void;
  class?: string;
  className?: string;
}

export const Paginator: Component<PaginatorProps> = (props) => {
  const rows = () => props.rows || 10;
  const totalRecords = () => props.totalRecords || 0;
  const first = () => props.first || 0;
  const pageCount = () => Math.ceil(totalRecords() / rows()) || 1;
  const currentPage = () => Math.floor(first() / rows());

  const changePage = (p: number) => {
    if (p < 0 || p >= pageCount()) return;
    props.onPageChange?.({ first: p * rows(), rows: rows(), page: p });
  };

  return (
    <div
      id={props.id}
      class={`hf-paginator rk-paginator ${props.className || props.class || ""}`.trim()}
    >
      <button
        type="button"
        disabled={currentPage() === 0}
        onClick={() => changePage(currentPage() - 1)}
        class="hf-paginator__btn hf-paginator__prev"
      >
        ‹ Prev
      </button>
      <span class="hf-paginator__current">
        Page {currentPage() + 1} of {pageCount()}
      </span>
      <button
        type="button"
        disabled={currentPage() >= pageCount() - 1}
        onClick={() => changePage(currentPage() + 1)}
        class="hf-paginator__btn hf-paginator__next"
      >
        Next ›
      </button>
    </div>
  );
};

export const RkPaginator = Paginator;
export default Paginator;
