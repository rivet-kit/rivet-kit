<script setup lang="ts">
/** HfAccordionHeader — the toggle button for its panel (aria-expanded/controls wired). */
import { inject } from "vue";
import { accordionKey, accordionPanelKey } from "./accordionContext";

const root = inject(accordionKey, null);
const panel = inject(accordionPanelKey, null);

function toggle() {
  if (root && panel) root.toggle(panel.value.value);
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
  >
    <slot />
  </button>
</template>
