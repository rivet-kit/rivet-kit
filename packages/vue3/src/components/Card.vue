<script setup lang="ts">
import type { BaseCardProps } from "@rivet-kit/core";

export type CardProps = BaseCardProps;

const props = defineProps<CardProps>();
</script>

<template>
  <div class="hf-card rk-card p-card">
    <div v-if="$slots.header || props.header" class="hf-card__header p-card-header">
      <slot name="header">{{ props.header }}</slot>
    </div>
    <div v-if="$slots.title || props.title" class="hf-card__title p-card-title">
      <slot name="title">{{ props.title }}</slot>
    </div>
    <div v-if="$slots.subtitle || props.subtitle" class="hf-card__subtitle p-card-subtitle">
      <slot name="subtitle">{{ props.subtitle }}</slot>
    </div>
    <div class="hf-card__content p-card-content">
      <slot name="content" />
      <slot />
    </div>
    <div v-if="$slots.footer || props.footer" class="hf-card__footer p-card-footer">
      <slot name="footer">{{ props.footer }}</slot>
    </div>
  </div>
</template>

<style scoped>
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-card) {
    width: 100%;
    border: 1px solid var(--color-border-subtle, rgba(23, 49, 36, 0.1));
    border-radius: var(--radius-2xl, 1.1rem);
    background: var(--color-surface-card, rgba(255, 255, 255, 0.85));
    color: var(--color-text-base, #173124);
    box-shadow: var(--shadow-card, 0 12px 28px rgba(17, 32, 22, 0.06));
    overflow: hidden;
  }

  :where(.hf-card__header) {
    padding: 1rem 1.1rem 0;
  }

  :where(.hf-card__title) {
    padding: 1rem 1.1rem 0.35rem;
    font-weight: 700;
    color: var(--color-text-base, #173124);
  }

  :where(.hf-card__subtitle) {
    padding: 0 1.1rem 0.35rem;
    font-size: 0.875rem;
    color: var(--color-text-soft, #4b5563);
  }

  :where(.hf-card__content) {
    padding: 0.8rem 1.1rem 1.1rem;
    color: var(--color-text-soft, #355645);
  }

  :where(.hf-card__footer) {
    padding: 0 1.1rem 1rem;
    border-top: 1px solid var(--color-border-subtle, rgba(23, 49, 36, 0.06));
  }
}
</style>
