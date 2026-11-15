<script setup lang="ts">
import { computed, useSlots } from "vue";
import type { BaseButtonProps } from "@rivet-kit/core";
import HfIcon from "./HfIcon.vue";
import type { IconName } from "../icons/icon.types.ts";

const props = withDefaults(defineProps<BaseButtonProps>(), {
  label: "",
  type: "button",
  variant: undefined,
  severity: undefined,
  size: "md",
  rounded: false,
  text: false,
  icon: "",
  loading: false,
});

const emit = defineEmits<{ click: [event: MouseEvent] }>();
const slots = useSlots();

const SEVERITIES = new Set([
  "primary",
  "secondary",
  "success",
  "info",
  "warn",
  "warning",
  "danger",
  "contrast",
]);
const VARIANTS = new Set(["solid", "outlined", "ghost", "link"]);

const resolvedSeverity = computed(() => {
  if (props.variant && SEVERITIES.has(props.variant)) {
    return props.variant === "warning" ? "warn" : props.variant;
  }
  if (props.severity) {
    return props.severity === "warning" ? "warn" : props.severity;
  }
  return "primary";
});

const resolvedVariant = computed(() => {
  if (props.variant && VARIANTS.has(props.variant)) {
    return props.variant;
  }
  return "solid";
});

const resolvedSize = computed(() => {
  const normalized = (props.size || "md").toLowerCase();
  if (normalized === "small") return "sm";
  if (normalized === "large") return "lg";
  return normalized;
});

const iconName = computed<IconName | undefined>(() => {
  if (!props.icon) {
    return undefined;
  }
  const normalized = props.icon.trim();
  if (!normalized) {
    return undefined;
  }
  const matches = normalized.match(/(?:^|\s)([a-zA-Z][a-zA-Z0-9-]*)$/);
  return (matches ? matches[1] : normalized) as IconName;
});

const isIconOnly = computed(() => Boolean(iconName.value && !props.label && !slots.default));

function handleClick(event: MouseEvent) {
  if (props.disabled || props.loading) {
    return;
  }
  emit("click", event);
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="hf-btn"
    :class="[
      `hf-btn--${resolvedVariant}`,
      `hf-btn--${resolvedSeverity}`,
      `hf-btn--${resolvedSize}`,
      {
        'hf-btn--rounded': rounded,
        'hf-btn--text': text,
        'hf-btn--icon-only': isIconOnly,
        'hf-btn--loading': loading,
      },
    ]"
    :aria-busy="loading || undefined"
    @click="handleClick"
  >
    <span v-if="iconName" class="hf-btn__icon" aria-hidden="true">
      <HfIcon :name="iconName" size="1em" />
    </span>
    <span v-if="label || $slots.default" class="hf-btn__label">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="loading" class="hf-btn__spinner" aria-label="Loading" />
  </button>
</template>
