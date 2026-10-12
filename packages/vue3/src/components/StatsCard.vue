<script setup lang="ts">
/**
 * StatsCard — small icon + value + label stat tile.
 *
 * Renders an `HfIcon` (from this package's own icon set) in a colored
 * swatch, next to a large value and a small label. `icon` accepts a free-form
 * string (e.g. a legacy PrimeIcons-style suffix) and is normalized down to an
 * `IconName` by extracting the trailing identifier segment via
 * `normalizedIcon`, falling back to `"chartBar"` when empty/unmatched.
 * `highlight` adds an amber ring around the whole tile.
 *
 * Props:
 * - `label` (string, required) — small caption under the value.
 * - `value` (number | string, required) — the headline stat.
 * - `icon` (string, optional, default `"chartBar"`) — normalized to an
 *   `IconName` before being passed to `HfIcon`.
 * - `color` ("default" | "green" | "amber" | "red", optional, default
 *   `"default"`) — controls the icon swatch background and icon color.
 * - `highlight` (boolean, optional, default `false`) — adds an amber ring
 *   around the tile.
 *
 * Slots: none.
 * Emits: none.
 */
import { computed } from "vue";
import HfIcon from "./HfIcon.vue";
import type { IconName } from "../icons/icon.types";

const props = withDefaults(
  defineProps<{
    label: string;
    value: number | string;
    icon?: string;
    color?: "default" | "green" | "amber" | "red";
    highlight?: boolean;
  }>(),
  {
    icon: "chartBar",
    color: "default",
    highlight: false,
  },
);

const normalizedIcon = computed<IconName>(() => {
  const raw = (props.icon ?? "").trim();
  if (!raw) {
    return "chartBar";
  }

  const matches = raw.match(/(?:^|\s)([a-zA-Z][a-zA-Z0-9-]*)$/);
  return (matches ? matches[1] : raw) as IconName;
});

const iconColor = computed(() => {
  if (props.color === "green") return "#4ade80";
  if (props.color === "amber") return "#fbbf24";
  if (props.color === "red") return "#f87171";
  return "#94a3b8";
});
</script>

<template>
  <div
    class="bg-slate-900 rounded-xl p-4 flex items-start gap-3"
    :class="{ 'ring-1 ring-amber-500/50': highlight }"
  >
    <div
      class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
      :class="{
        'bg-slate-800': color === 'default',
        'bg-green-900/50': color === 'green',
        'bg-amber-900/50': color === 'amber',
        'bg-red-900/50': color === 'red',
      }"
    >
      <HfIcon :name="normalizedIcon" size="0.875rem" :style="{ color: iconColor }" />
    </div>
    <div>
      <div class="text-xl font-semibold text-white leading-none mb-0.5">{{ value }}</div>
      <div class="text-xs text-slate-500">{{ label }}</div>
    </div>
  </div>
</template>
