<script setup lang="ts">
/**
 * MoodTag — small colored pill for a single herb mood.
 *
 * Maps each `HerbMood` value to a distinct color scheme and an i18n key
 * (`mood.<value>`), resolved via `useI18n()`'s `t()`. Requires a `vue-i18n`
 * instance registered on the host app with those `mood.*` keys defined.
 *
 * Props:
 * - `mood` (HerbMood, required) — one of the 14 mood enum values (e.g.
 *   "relaxing", "uplifting", "focusing", ...).
 *
 * Slots: none.
 * Emits: none.
 */
import { useI18n } from 'vue-i18n'
import type { HerbMood } from "@herbful/shared-types";

defineProps<{
  mood: HerbMood;
}>();

const { t } = useI18n()

const moodConfig: Record<HerbMood, { label: string; classes: string }> = {
  relaxing: {
    label: "mood.relaxing",
    classes: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  },
  uplifting: {
    label: "mood.uplifting",
    classes: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  },
  focusing: { label: "mood.focusing", classes: "bg-blue-500/15 text-blue-300 border-blue-500/25" },
  sedating: {
    label: "mood.sedating",
    classes: "bg-slate-500/15 text-slate-300 border-slate-500/25",
  },
  energizing: {
    label: "mood.energizing",
    classes: "bg-yellow-500/15 text-yellow-300 border-yellow-500/25",
  },
  pain_relief: {
    label: "mood.pain_relief",
    classes: "bg-orange-500/15 text-orange-300 border-orange-500/25",
  },
  digestive: {
    label: "mood.digestive",
    classes: "bg-lime-500/15 text-lime-300 border-lime-500/25",
  },
  anti_anxiety: {
    label: "mood.anti_anxiety",
    classes: "bg-teal-500/15 text-teal-300 border-teal-500/25",
  },
  grounding: {
    label: "mood.grounding",
    classes: "bg-stone-500/15 text-stone-300 border-stone-500/25",
  },
  aphrodisiac: {
    label: "mood.aphrodisiac",
    classes: "bg-rose-500/15 text-rose-300 border-rose-500/25",
  },
  dream: { label: "mood.dream", classes: "bg-violet-500/15 text-violet-300 border-violet-500/25" },
  spiritual: {
    label: "mood.spiritual",
    classes: "bg-purple-500/15 text-purple-300 border-purple-500/25",
  },
  immune: { label: "mood.immune", classes: "bg-green-500/15 text-green-300 border-green-500/25" },
  respiratory: {
    label: "mood.respiratory",
    classes: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
  },
};
</script>

<template>
  <span
    class="inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full border"
    :class="moodConfig[mood].classes"
  >
    {{ t(moodConfig[mood].label) }}
  </span>
</template>

<style scoped>
/* @layer components — see Button.vue's own comment for why this is required
   (Tailwind v4 layer ordering + Vue scoped-style specificity). No :where()
   wrap needed here: `*` already has zero specificity. */
@layer properties, theme, base, components, utilities;

@layer components {
@media (prefers-reduced-motion: reduce) {
  * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
}
</style>
