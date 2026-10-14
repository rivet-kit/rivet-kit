<script setup lang="ts">
/**
 * HfAccordion — PrimeVue-compatible accordion root. `value` is the open
 * panel's value (or an array of them with `multiple`); clicking a header
 * toggles its panel and emits `update:value`. Works uncontrolled too: the
 * initial `value` seeds local state, so `<Accordion value="0">` opens the
 * first panel and still lets users collapse it.
 */
import { provide, ref, watch } from "vue";
import type { BaseAccordionProps } from "@rivet-kit/core";
import { accordionKey, type AccordionValue } from "./accordionContext";

const props = defineProps<BaseAccordionProps>();

const emit = defineEmits<{ "update:value": [value: AccordionValue | AccordionValue[] | null] }>();

const toList = (v: typeof props.value): AccordionValue[] =>
  v === null || v === undefined ? [] : Array.isArray(v) ? [...v] : [v];

const open = ref<AccordionValue[]>(toList(props.value));
watch(
  () => props.value,
  (v) => {
    open.value = toList(v);
  },
);

const same = (a: AccordionValue, b: AccordionValue) => String(a) === String(b);

provide(accordionKey, {
  isOpen: (value) => open.value.some((v) => same(v, value)),
  toggle(value) {
    const wasOpen = open.value.some((v) => same(v, value));
    if (props.multiple) {
      open.value = wasOpen ? open.value.filter((v) => !same(v, value)) : [...open.value, value];
      emit("update:value", open.value);
    } else {
      open.value = wasOpen ? [] : [value];
      emit("update:value", wasOpen ? null : value);
    }
  },
});
</script>

<template>
  <div class="hf-accordion">
    <slot />
  </div>
</template>
