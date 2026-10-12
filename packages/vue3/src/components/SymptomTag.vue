<template>
  <span
    class="bg-surface-overlay border border-border-subtle text-text-soft text-xs rounded-full px-2.5 py-0.5"
  >
    {{ label }}
  </span>
</template>

<script setup lang="ts">
/**
 * SymptomTag — small pill showing a symptom's localized label.
 *
 * Pure display component: renders `symptom.label[locale]` directly (this is
 * server-resolved `LocalizedText` domain content, not a vue-i18n key — no
 * `t()`/`$t()` involved).
 *
 * Props:
 * - `symptom` (Symptom, required) — `{ id, label: LocalizedText }`.
 * - `locale` (SupportedLocale, required) — which language of `symptom.label`
 *   to render.
 *
 * Slots: none.
 * Emits: none.
 */
import { computed } from "vue";
import type { Symptom, SupportedLocale } from "@herbful/shared-types";

const props = defineProps<{
  symptom: Symptom;
  locale: SupportedLocale;
}>();

const label = computed(() => props.symptom.label[props.locale]);
</script>
