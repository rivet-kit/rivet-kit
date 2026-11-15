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
import type { BaseStatsCardProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon.vue";
import type { IconName } from "../icons/icon.types";

const props = withDefaults(defineProps<BaseStatsCardProps>(), {
  icon: "chartBar",
  color: "default",
  highlight: false,
  changeDirection: "neutral",
});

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

const swatchBg = computed(() => {
  if (props.color === "green") return "rgba(34, 197, 94, 0.12)";
  if (props.color === "amber") return "rgba(245, 158, 11, 0.12)";
  if (props.color === "red") return "rgba(239, 68, 68, 0.12)";
  return "rgba(23, 49, 36, 0.06)";
});
</script>

<template>
  <div
    :class="[
      'hf-stats-card rk-stats-card',
      { 'hf-stats-card--highlight rk-stats-card--highlight': highlight },
    ]"
  >
    <div class="hf-stats-card__header rk-stats-card__header">
      <div
        class="hf-stats-card__icon rk-stats-card__icon"
        :style="{ backgroundColor: swatchBg, color: iconColor }"
      >
        <HfIcon :name="normalizedIcon" :size="22" />
      </div>
      <span
        v-if="change !== undefined"
        :class="[
          'hf-stats-card__change rk-stats-card__change',
          {
            'hf-stats-card__change--positive rk-stats-card__change--positive':
              changeDirection === 'positive',
            'hf-stats-card__change--negative rk-stats-card__change--negative':
              changeDirection === 'negative',
          },
        ]"
      >
        {{ change }}
      </span>
    </div>
    <div class="hf-stats-card__value rk-stats-card__value">{{ value }}</div>
    <div class="hf-stats-card__label rk-stats-card__label">{{ label ?? title }}</div>
    <div v-if="help" class="hf-stats-card__help rk-stats-card__help">{{ help }}</div>
  </div>
</template>
