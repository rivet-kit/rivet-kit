<script lang="ts">
  import type { BasePaginatorProps } from "@rivet-kit/core";

  interface Props extends BasePaginatorProps {
    onpagechange?: (event: { first: number; rows: number; page: number }) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    first = $bindable(0),
    rows = 10,
    totalRecords = 0,
    onpagechange,
    class: className = "",
    ...restProps
  }: Props = $props();

  const pageCount = $derived(Math.ceil(totalRecords / (rows || 1)) || 1);
  const currentPage = $derived(Math.floor(first / (rows || 1)));

  function changePage(p: number) {
    if (p < 0 || p >= pageCount) return;
    first = p * rows;
    onpagechange?.({ first: p * rows, rows, page: p });
  }
</script>

<div class={`hf-paginator rk-paginator ${className}`.trim()} {...restProps}>
  <button
    type="button"
    disabled={currentPage === 0}
    onclick={() => changePage(currentPage - 1)}
    class="hf-paginator__btn hf-paginator__prev"
  >
    ‹ Prev
  </button>
  <span class="hf-paginator__current">
    Page {currentPage + 1} of {pageCount}
  </span>
  <button
    type="button"
    disabled={currentPage >= pageCount - 1}
    onclick={() => changePage(currentPage + 1)}
    class="hf-paginator__btn hf-paginator__next"
  >
    Next ›
  </button>
</div>
