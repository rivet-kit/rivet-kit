<script setup lang="ts">
/**
 * SafetyBadge — pill badge showing a herb's vaporizable-status.
 *
 * Maps each `VaporizableStatus` value ("yes" | "partial" | "caution" | "no")
 * to an icon + color scheme (emerald/amber/orange/red) and a translated
 * label via `useI18n()`'s `t(\`herb.safety.${vaporizableStatus}\`)`. Requires
 * a `vue-i18n` instance registered on the host app.
 *
 * Props:
 * - `vaporizableStatus` (VaporizableStatus, required) — the status to render.
 *
 * Slots: none.
 * Emits: none.
 */
import { useI18n } from 'vue-i18n'
import type { VaporizableStatus } from "@herbful/shared-types";
import type { IconName } from "../icons/icon.types";
import HfIcon from "./HfIcon.vue";

defineProps<{
  vaporizableStatus: VaporizableStatus;
}>();

const { t } = useI18n()

const statusConfig: Record<VaporizableStatus, { icon: IconName; classes: string }> = {
  yes: { icon: "check", classes: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25" },
  partial: { icon: "warning", classes: "bg-amber-500/15 text-amber-300 border-amber-500/25" },
  caution: { icon: "warning", classes: "bg-orange-500/15 text-orange-300 border-orange-500/25" },
  no: { icon: "ban", classes: "bg-red-500/15 text-red-400 border-red-500/25" },
};
</script>

<template>
  <span
    :class="[
      statusConfig[vaporizableStatus].classes,
      'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border',
    ]"
  >
    <HfIcon :name="statusConfig[vaporizableStatus].icon" size="0.75rem" />
    {{ t(`herb.safety.${vaporizableStatus}`) }}
  </span>
</template>
