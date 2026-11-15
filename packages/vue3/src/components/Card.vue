<script setup lang="ts">
import type { BaseCardProps } from "@rivet-kit/core";

export type CardProps = BaseCardProps;

const props = defineProps<CardProps>();
</script>

<template>
  <div class="hf-card rk-card">
    <div v-if="$slots.header || props.header" class="hf-card__header">
      <slot name="header">{{ props.header }}</slot>
    </div>
    <div v-if="$slots.title || props.title" class="hf-card__title">
      <slot name="title">{{ props.title }}</slot>
    </div>
    <div v-if="$slots.subtitle || props.subtitle" class="hf-card__subtitle">
      <slot name="subtitle">{{ props.subtitle }}</slot>
    </div>
    <div v-if="$slots.content || $slots.default" class="hf-card__content">
      <slot name="content" />
      <slot />
    </div>
    <div v-if="$slots.footer || props.footer" class="hf-card__footer">
      <slot name="footer">{{ props.footer }}</slot>
    </div>
  </div>
</template>
