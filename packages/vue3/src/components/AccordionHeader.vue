<script setup lang="ts">
/** HfAccordionHeader — the toggle button for its panel (aria-expanded/controls wired). */
import { inject } from "vue";
import type { BaseAccordionHeaderProps } from "@rivet-kit/core";
import { accordionKey, accordionPanelKey } from "./accordionContext";

export type AccordionHeaderProps = BaseAccordionHeaderProps;

defineProps<AccordionHeaderProps>();

const root = inject(accordionKey, null);
const panel = inject(accordionPanelKey, null);

function toggle() {
  if (root && panel) root.toggle(panel.value.value);
}

function handleKeyDown(e: KeyboardEvent) {
  const current = e.currentTarget as HTMLElement | null;
  const rootEl = current?.closest(".hf-accordion");
  if (!rootEl || !current) return;
  const headers = Array.from(
    rootEl.querySelectorAll<HTMLButtonElement>(".hf-accordion-header:not([disabled])"),
  );
  const idx = headers.indexOf(current as HTMLButtonElement);
  if (idx === -1) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    const next = headers[(idx + 1) % headers.length];
    next?.focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    const prev = headers[(idx - 1 + headers.length) % headers.length];
    prev?.focus();
  } else if (e.key === "Home") {
    e.preventDefault();
    headers[0]?.focus();
  } else if (e.key === "End") {
    e.preventDefault();
    headers[headers.length - 1]?.focus();
  }
}
</script>

<template>
  <button
    :id="panel?.headerId"
    type="button"
    class="hf-accordion-header"
    :aria-expanded="panel ? panel.open.value : undefined"
    :aria-controls="panel?.contentId"
    @click="toggle"
    @keydown="handleKeyDown"
  >
    <slot />
  </button>
</template>
