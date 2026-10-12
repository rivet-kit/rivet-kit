<script setup lang="ts">
/** HfAccordionPanel — one collapsible section; `value` identifies it to the root. */
import { computed, inject, provide, useId } from "vue";
import { accordionKey, accordionPanelKey, type AccordionValue } from "./accordionContext";

const props = defineProps<{ value: AccordionValue }>();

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
  <div :class="['hf-accordion-panel', { 'hf-accordion-panel--open': open }]">
    <slot />
  </div>
</template>
