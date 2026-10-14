<script setup lang="ts">
/**
 * PremiumBadge — small amber "Premium" pill.
 *
 * Renders nothing unless `isPremium` is true; when true, shows a crown icon
 * and the literal text "Premium". Purely presentational, no i18n/router
 * dependency.
 *
 * Props:
 * - `isPremium` (boolean, optional) — controls visibility (default falsy/hidden).
 *
 * Slots: none.
 * Emits: none.
 */
import type { BasePremiumBadgeProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon.vue";
defineProps<BasePremiumBadgeProps>();
</script>

<template>
  <span
    v-if="isPremium"
    class="bg-amber-500/15 text-amber-300 border border-amber-500/25 text-xs font-medium px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"
  >
    <HfIcon name="crown" size="0.75rem" />
    Premium
  </span>
</template>
