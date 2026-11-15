<script setup lang="ts">
/** HfAccordionPanel — one collapsible section; `value` identifies it to the root. */
import { computed, inject, provide, useId } from "vue";
import type { BaseAccordionPanelProps } from "@rivet-kit/core";
import { accordionKey, accordionPanelKey } from "./accordionContext";

export type AccordionPanelProps = BaseAccordionPanelProps;

const props = defineProps<AccordionPanelProps>();

const root = inject(accordionKey, null);
const id = useId();
const open = computed(() => root?.isOpen(props.value) ?? true);

provide(accordionPanelKey, {
  value: computed(() => props.value),
  open,
  headerId: `${id}-header`,
  contentId: `${id}-content`,
});
</script>

<template>
  <div
    :class="[
      'hf-accordion-panel rk-accordion-panel hf-accordion-item',
      {
        'hf-accordion-panel--open': open,
        'hf-accordion-item--expanded': open,
      },
    ]"
  >
    <slot />
  </div>
</template>
