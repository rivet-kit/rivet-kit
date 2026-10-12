<template>
  <div class="flex flex-col gap-0.5 py-1.5">
    <div class="flex items-center gap-2">
      <span class="text-text-base text-xs font-medium">{{ compound.name }}</span>
      <span
        v-if="compound.chemicalClass"
        class="bg-white/5 text-text-muted border border-white/10 text-[0.65rem] px-1.5 py-0.5 rounded-full"
      >
        {{ compound.chemicalClass[locale] }}
      </span>
      <span
        class="bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 text-xs px-1.5 py-0.5 rounded-full"
      >
        {{ compound.start }}°C
      </span>
      <ConcentrationRing v-if="level" :concentration="levelToConcentration[level]" />
      <span v-if="compound.effect" class="text-text-muted text-xs">{{
        compound.effect[locale]
      }}</span>
    </div>
    <p v-if="compound.description" class="text-text-muted/70 text-[0.68rem] leading-snug">
      {{ compound.description[locale] }}
    </p>
  </div>
</template>

<script setup lang="ts">
/**
 * CompoundBadge — detail row for a single herb compound.
 *
 * Shows the compound's name, optional chemical-class tag, extraction start
 * temperature (`start`°C), an optional ConcentrationRing (when `level` is
 * given), optional effect text, and an optional longer description. All
 * localized text fields (`chemicalClass`, `effect`, `description`) are
 * server-resolved `LocalizedText`, rendered via `[locale]` indexing — not
 * vue-i18n keys.
 *
 * Props:
 * - `compound` (Compound, required) — the compound record to render.
 * - `level` (1 | 2 | 3 | 4, optional) — when provided, renders a
 *   ConcentrationRing mapped to "trace" | "minor" | "major" | "very-major".
 * - `locale` (SupportedLocale, required) — language to read from the
 *   compound's `LocalizedText` fields.
 *
 * Slots: none.
 * Emits: none.
 */
import type { Compound, HerbResearchConcentration, SupportedLocale } from "@herbful/shared-types";
import ConcentrationRing from "./ConcentrationRing.vue";

defineProps<{
  compound: Compound;
  level?: 1 | 2 | 3 | 4;
  locale: SupportedLocale;
}>();

const levelToConcentration: Record<1 | 2 | 3 | 4, HerbResearchConcentration> = {
  1: "trace",
  2: "minor",
  3: "major",
  4: "very-major",
};
</script>
