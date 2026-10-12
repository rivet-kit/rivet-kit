<script setup lang="ts">
/**
 * ConcentrationRing — 4-bar indicator of a compound's research concentration.
 *
 * Renders 1-4 filled bars (of 4) depending on `concentration`, with darker/lighter
 * emerald shades for higher levels. Purely presentational and non-interactive
 * (`aria-hidden="true"`); the concentration value is exposed via the `title`
 * attribute for sighted mouse users. Used internally by CompoundBadge.
 *
 * Props:
 * - `concentration` (`HerbResearchConcentration`, required) — one of
 *   "trace" | "minor" | "major" | "very-major"; controls both the bar count
 *   (1-4) and the color shade.
 *
 * Slots: none.
 * Emits: none.
 */
import type { HerbResearchConcentration } from "@herbful/shared-types";

defineProps<{
  concentration: HerbResearchConcentration;
}>();

const sizeMap: Record<HerbResearchConcentration, number> = {
  trace: 1,
  minor: 2,
  major: 3,
  "very-major": 4,
};

const colorMap: Record<HerbResearchConcentration, string> = {
  trace: "text-slate-400",
  minor: "text-emerald-400",
  major: "text-emerald-300",
  "very-major": "text-emerald-200",
};
</script>

<template>
  <span
    :title="concentration"
    class="inline-flex items-center gap-0.5"
    aria-hidden="true"
  >
    <span
      v-for="i in 4"
      :key="i"
      :class="[
        'block rounded-full w-1',
        i <= sizeMap[concentration] ? colorMap[concentration] : 'text-slate-600',
      ]"
      :style="{ height: `${i * 3}px`, background: 'currentColor' }"
    />
  </span>
</template>
