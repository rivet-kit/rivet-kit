<script setup lang="ts">
/** HfAccordionContent — the panel body, shown only while its panel is open. */
import { inject } from "vue";
import type { BaseAccordionContentProps } from "@rivet-kit/core";
import { accordionPanelKey } from "./accordionContext";

export type AccordionContentProps = BaseAccordionContentProps;

defineProps<AccordionContentProps>();

const panel = inject(accordionPanelKey, null);
</script>

<template>
  <div
    v-show="panel ? panel.open.value : true"
    :id="panel?.contentId"
    class="hf-accordion-content"
    role="region"
    :aria-labelledby="panel?.headerId"
  >
    <slot />
  </div>
</template>
