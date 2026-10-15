<script setup lang="ts">
import type { BaseTabListProps } from "@rivet-kit/core";

export type TabListProps = BaseTabListProps;

defineProps<TabListProps>();

function handleKeyDown(e: KeyboardEvent) {
  const container = e.currentTarget as HTMLElement | null;
  if (!container) return;
  const tabs = Array.from(
    container.querySelectorAll<HTMLButtonElement>('button[role="tab"]:not([disabled])'),
  );
  const idx = tabs.findIndex((t) => t === document.activeElement);
  if (idx === -1) return;

  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    e.preventDefault();
    const next = tabs[(idx + 1) % tabs.length];
    next?.focus();
    next?.click();
  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    e.preventDefault();
    const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
    prev?.focus();
    prev?.click();
  } else if (e.key === "Home") {
    e.preventDefault();
    tabs[0]?.focus();
    tabs[0]?.click();
  } else if (e.key === "End") {
    e.preventDefault();
    tabs[tabs.length - 1]?.focus();
    tabs[tabs.length - 1]?.click();
  }
}
</script>

<template>
  <div
    class="rk-tablist p-tablist flex border-b border-gray-200 dark:border-gray-700"
    role="tablist"
    @keydown="handleKeyDown"
  >
    <slot />
  </div>
</template>
