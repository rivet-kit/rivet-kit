<template>
  <div
    class="relative rounded-2xl border border-border-subtle bg-surface-raised shadow-[0_4px_24px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-emerald-500/30 hover:shadow-[0_8px_40px_rgba(0,0,0,0.55),0_0_0_1px_rgba(52,211,102,0.08)] hover:-translate-y-0.5 overflow-hidden"
  >
    <Tag
      v-if="isOfflineAvailable && isPremium"
      :value="t('offline.available')"
      severity="success"
      class="text-[10px] absolute top-2 right-2"
    />
    <div class="p-4 pb-3">
      <div class="flex items-start justify-between gap-2 mb-1.5">
        <div class="min-w-0 flex-1">
          <RouterLink
            :to="`/${locale}/herb/${herb.id}`"
            class="hover:underline decoration-emerald-400"
          >
            <h3 class="font-semibold text-text-base text-base leading-tight truncate">
              {{ herb.name[locale] }}
            </h3>
          </RouterLink>
          <p class="text-text-muted text-xs italic mt-0.5">{{ herb.botanicalName }}</p>
        </div>
        <div class="flex flex-col items-end gap-1.5 shrink-0">
          <span
            class="bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap"
          >
            {{ herb.idealTempMin }}–{{ herb.idealTempMax }}°C
          </span>
          <SafetyBadge v-if="vaporizableStatus" :vaporizable-status="vaporizableStatus" />
        </div>
      </div>

      <p class="text-text-soft text-sm leading-relaxed mb-3">{{ herb.effect[locale] }}</p>

      <div v-if="herb.moods?.length" class="flex flex-wrap gap-1.5 mb-2.5">
        <MoodTag v-for="mood in herb.moods" :key="mood" :mood="mood" />
      </div>

      <div class="flex flex-wrap gap-1 mb-3">
        <SymptomTag
          v-for="symptom in herb.symptoms"
          :key="symptom.id"
          :symptom="symptom"
          :locale="locale"
        />
      </div>

      <div
        v-if="herb.warning"
        class="bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5 mb-3"
      >
        <p class="text-amber-300 text-xs flex items-start gap-1.5">
          <HfIcon name="warning" class="mt-0.5 shrink-0" size="0.75rem" />
          {{ herb.warning[locale] }}
        </p>
      </div>

      <div class="flex items-center justify-between gap-2">
        <button
          class="text-text-muted hover:text-text-soft text-xs font-medium flex items-center gap-1 transition-colors"
          @click="expanded = !expanded"
        >
          <HfIcon :name="expanded ? 'chevronUp' : 'chevronDown'" size="0.75rem" />
          {{ t("herb_library.compounds_label") }}
        </button>
        <button
          :class="
            isSelected
              ? 'bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/25'
              : 'bg-emerald-500 hover:bg-emerald-400 text-[#0c1a10]'
          "
          class="text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors"
          @click="$emit('toggle', herb.id)"
        >
          {{ isSelected ? t("herb_library.remove_from_mix") : t("herb_library.add_to_mix") }}
        </button>
      </div>
    </div>

    <div v-if="expanded" class="border-t border-border-subtle bg-surface/40 px-4 pt-3 pb-4">
      <p class="text-text-muted text-xs font-medium uppercase tracking-wider mb-2.5">
        {{ t("herb_library.compounds_label") }}
      </p>
      <div class="space-y-1.5">
        <CompoundBadge
          v-for="compound in herb.compounds"
          :key="compound.name"
          :compound="compound"
          :locale="locale"
        />
      </div>
      <div class="mt-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-2.5">
        <p class="text-emerald-300/80 text-xs">{{ herb.tip[locale] }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * HerbCard — expandable summary card for a single herb.
 *
 * Shows the herb's localized name (linked to `/{locale}/herb/{id}`), botanical
 * name, ideal vaporize temperature range, safety badge, mood tags, symptom
 * tags, an optional warning callout, and an expandable compound breakdown
 * (with tip) toggled by the user. Also shows an "offline available" tag when
 * `isPremium` is true and the herb's data is cached in the `herb-data-runtime`
 * Cache Storage bucket.
 *
 * Requires a `vue-i18n` instance (`useI18n`) and `vue-router` (`RouterLink`,
 * plus a globally-registered `Tag` component — e.g. via this package's
 * PrimeVue-compat layer) in the host app.
 *
 * Props:
 * - `herb` (Herb, required) — the herb record to render.
 * - `isSelected` (boolean, required) — whether this herb is currently in the
 *   user's mix; toggles the add/remove button's label and styling.
 * - `vaporizableStatus` (HerbVaporizableStatus, optional) — when provided,
 *   renders a SafetyBadge next to the temperature range.
 * - `isPremium` (boolean, optional) — gates the offline-availability check
 *   and tag.
 *
 * Emits:
 * - `toggle` (`id: string`) — fired with `herb.id` when the add/remove button
 *   is clicked.
 *
 * Slots: none.
 */
import { ref, onMounted, computed } from "vue";
import { useI18n } from "vue-i18n";
import type { Herb, HerbVaporizableStatus, SupportedLocale } from "@herbful/shared-types";
import SymptomTag from "./SymptomTag.vue";
import CompoundBadge from "./CompoundBadge.vue";
import MoodTag from "./MoodTag.vue";
import SafetyBadge from "./SafetyBadge.vue";
import HfIcon from "./HfIcon.vue";
// Imported, not resolved globally: it rendered nothing outside apps that
// happened to run installHerbFullUi(), silently dropping the offline badge.
import Tag from "./Tag.vue";

const props = defineProps<{
  herb: Herb;
  isSelected: boolean;
  vaporizableStatus?: HerbVaporizableStatus;
  isPremium?: boolean;
}>();

defineEmits<{
  toggle: [id: string];
}>();

const { t, locale: rawLocale } = useI18n();
const locale = computed((): SupportedLocale => rawLocale.value as SupportedLocale);
const expanded = ref(false);
const isOfflineAvailable = ref(false);

onMounted(async () => {
  if (!props.isPremium) return;
  try {
    isOfflineAvailable.value = await caches.has("herb-data-runtime");
  } catch {
    // caches API not available
  }
});
</script>
