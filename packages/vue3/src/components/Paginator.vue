<script setup lang="ts">
/**
 * HfPaginator — PrimeVue-compatible page navigation (`first`/`rows`/
 * `totalRecords` in, `page` event out). Replaces a placeholder that rendered
 * the literal text "Paginator", which left growers' NotificationsView stuck on
 * page 1 (#257).
 *
 * Button labels are props, like AppNavbar's, so the host app's own vue-i18n
 * owns the copy.
 */
import { computed } from "vue";
import type { BasePaginatorProps } from "@rivet-kit/core";

export interface PaginatorProps extends BasePaginatorProps {
  prevLabel: string;
  nextLabel: string;
  /** Accessible name for the nav landmark. */
  label: string;
}

export interface PageState {
  /** Zero-based page index. */
  page: number;
  /** Index of the first record on the page. */
  first: number;
  rows: number;
  pageCount: number;
}

const props = withDefaults(defineProps<PaginatorProps>(), { first: 0, rows: 10, totalRecords: 0 });

const emit = defineEmits<{ page: [state: PageState] }>();

const pageCount = computed(() =>
  Math.max(1, Math.ceil(props.totalRecords / Math.max(1, props.rows))),
);
const current = computed(() =>
  Math.min(pageCount.value - 1, Math.floor(props.first / Math.max(1, props.rows))),
);
const pages = computed(() => Array.from({ length: pageCount.value }, (_, i) => i));

function go(page: number) {
  if (page < 0 || page >= pageCount.value || page === current.value) return;
  emit("page", { page, first: page * props.rows, rows: props.rows, pageCount: pageCount.value });
}
</script>

<template>
  <nav class="hf-paginator" :aria-label="label">
    <button
      type="button"
      class="hf-paginator__step"
      :disabled="current === 0"
      :aria-label="prevLabel"
      @click="go(current - 1)"
    >
      ‹
    </button>
    <button
      v-for="p in pages"
      :key="p"
      type="button"
      :class="['hf-paginator__page', { 'hf-paginator__page--active': p === current }]"
      :aria-current="p === current ? 'page' : undefined"
      @click="go(p)"
    >
      {{ p + 1 }}
    </button>
    <button
      type="button"
      class="hf-paginator__step"
      :disabled="current === pageCount - 1"
      :aria-label="nextLabel"
      @click="go(current + 1)"
    >
      ›
    </button>
  </nav>
</template>

<style scoped>
.hf-paginator {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
}

.hf-paginator__step,
.hf-paginator__page {
  min-width: 2.25rem;
  min-height: 2.25rem;
  padding: 0 0.5rem;
  border: 1px solid var(--color-border-subtle, rgba(0, 0, 0, 0.12));
  border-radius: 0.5rem;
  background: transparent;
  color: var(--color-text-base, inherit);
  cursor: pointer;
}

.hf-paginator__step:disabled {
  opacity: 0.4;
  cursor: default;
}

.hf-paginator__page--active {
  background: var(--color-primary, #2a6b3c);
  border-color: var(--color-primary, #2a6b3c);
  color: #fff;
}
</style>
