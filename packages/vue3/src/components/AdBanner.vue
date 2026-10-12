<script setup lang="ts">
/**
 * AdBanner — placement-aware "support us" / ad slot banner.
 *
 * Renders nothing when `isPremium` is true (premium users see no ads).
 * Otherwise renders a thin bar with a support message and a "remove with
 * premium" link (`href="#premium"`), tagged with a `ad-banner--<placement>`
 * modifier class for placement-specific styling by the host app. Requires a
 * `vue-i18n` instance registered on the host app (uses `useI18n()`'s `t()`
 * for the `ads.support` / `ads.remove_with_premium` keys).
 *
 * Props:
 * - `placement` ("header" | "sidebar" | "inline" | "footer", required) —
 *   controls the `ad-banner--<placement>` modifier class.
 * - `isPremium` (boolean, optional) — when true, hides the banner entirely.
 *
 * Slots: none.
 * Emits: none.
 */
import { useI18n } from 'vue-i18n'

defineProps<{ placement: "header" | "sidebar" | "inline" | "footer"; isPremium?: boolean }>()

const { t } = useI18n()
</script>

<template>
  <div v-if="!isPremium" :class="['ad-banner', `ad-banner--${placement}`]">
    <div
      class="flex items-center justify-between bg-[#0f2916] border-y border-border-subtle px-4 py-2 text-xs text-text-soft"
    >
      <span>{{ t("ads.support") }}</span>
      <a
        href="#premium"
        class="text-emerald-400 hover:text-emerald-300 font-medium ml-2 transition-colors"
      >
        {{ t("ads.remove_with_premium") }}
      </a>
    </div>
  </div>
</template>
