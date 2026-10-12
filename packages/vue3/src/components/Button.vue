<script setup lang="ts">
import { computed } from "vue";
import HfIcon from "./HfIcon.vue";
import type { IconName } from "../icons/icon.types.ts";

const props = withDefaults(
  defineProps<{
    label?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    variant?: "primary" | "secondary" | "success" | "danger" | "ghost";
    severity?: "primary" | "secondary" | "success" | "warning" | "danger" | "info";
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "small" | "large";
    rounded?: boolean;
    text?: boolean;
    icon?: string;
    loading?: boolean;
  }>(),
  {
    label: "",
    type: "button",
    // No defaults for variant/severity: a defaulted variant always won the
    // `variant || severity` below, so every PrimeVue-style
    // `severity="secondary"` call site silently rendered as primary.
    variant: undefined,
    severity: undefined,
    size: "md",
    rounded: false,
    text: false,
    icon: "",
    loading: false,
  },
);

const emit = defineEmits<{ click: [event: MouseEvent] }>();

const resolvedVariant = computed(() => props.variant ?? props.severity ?? "primary");
const resolvedSize = computed(() => {
  const normalized = props.size.toLowerCase();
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
      `hf-btn--${resolvedSize}`,
      { 'hf-btn--rounded': rounded, 'hf-btn--text': text, 'hf-btn--loading': loading },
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

<style scoped>
/* Wrapped in @layer components: Tailwind v4 puts every utility class in
   @layer utilities, and per the CSS cascade-layers spec, ANY layered rule
   loses to ANY unlayered rule regardless of specificity — so a plain
   `<style scoped>` block (unlayered) always beat a consumer-passed utility
   like `md:hidden`, no matter what. Tailwind's own `@import "tailwindcss"`
   pre-declares the `components` layer between `base` and `utilities`
   specifically so component libraries can opt into losing to utilities as
   expected. :where() on top of that keeps specificity at zero even within
   the layer, so Vue's scoped-style [data-v-xxx] attribute-selector boost
   can't cause surprises there either. See GitHub issue #224.

   That pre-declared order only holds if Tailwind's own CSS is the first
   thing the browser ever sees declare a `components` layer. Vite splits this
   component's <style> block into its own CSS chunk, and in a production
   build that chunk's <link> can land in index.html BEFORE the app's main
   Tailwind bundle — so `components` gets first-declared here, on its own,
   with no `base`/`utilities` siblings yet. Per the CSS Cascade Layers spec,
   a layer's position is fixed at first mention, so app.css's later
   `@layer theme, base, components, utilities;` can no longer relocate an
   already-known `components` — it lands base AFTER components (base wins),
   and Preflight's `padding:0`/`border-radius:0` resets silently defeat this
   button's own padding and radius. Repeating the exact same bare
   pre-declaration here, before this file's own `@layer components` block,
   fixes it regardless of chunk load order: whichever copy loads first
   establishes the full correct order once, and the rest are harmless
   no-op repeats of an already-agreed order. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-btn) {
    --hf-btn-bg: linear-gradient(135deg, rgba(58, 145, 83, 0.98), rgba(42, 107, 60, 0.96));
    --hf-btn-bg-strong: rgba(20, 61, 39, 0.96);
    --hf-btn-fg: #f4fff7;
    --hf-btn-border: rgba(23, 49, 36, 0.18);
    --hf-btn-shadow: 0 10px 24px rgba(24, 71, 42, 0.22);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border: 1px solid var(--hf-btn-border);
    border-radius: 0.8rem;
    padding: 0.7rem 1rem;
    min-height: 2.75rem;
    font-weight: 700;
    font-size: 0.95rem;
    line-height: 1;
    color: var(--hf-btn-fg);
    background: var(--hf-btn-bg);
    box-shadow: var(--hf-btn-shadow);
    cursor: pointer;
    transition:
      transform 160ms ease,
      box-shadow 160ms ease,
      opacity 160ms ease,
      border-color 160ms ease;
  }

  :where(.hf-btn):hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 14px 28px rgba(24, 71, 42, 0.26);
  }

  :where(.hf-btn):focus-visible {
    outline: 2px solid rgba(118, 207, 145, 0.8);
    outline-offset: 2px;
  }

  :where(.hf-btn):disabled {
    opacity: 0.52;
    cursor: not-allowed;
    box-shadow: none;
  }

  :where(.hf-btn--secondary) {
    --hf-btn-bg: rgba(23, 49, 36, 0.04);
    --hf-btn-fg: var(--color-text-base, #173124);
    --hf-btn-border: rgba(23, 49, 36, 0.12);
    --hf-btn-shadow: none;
  }

  :where(.hf-btn--success) {
    --hf-btn-bg: linear-gradient(135deg, rgba(34, 197, 94, 0.9), rgba(22, 163, 74, 0.92));
    --hf-btn-shadow: 0 12px 26px rgba(34, 197, 94, 0.22);
  }

  :where(.hf-btn--danger) {
    --hf-btn-bg: linear-gradient(135deg, rgba(239, 68, 68, 0.95), rgba(185, 28, 28, 0.96));
    --hf-btn-shadow: 0 12px 28px rgba(190, 24, 93, 0.22);
  }

  :where(.hf-btn--ghost) {
    --hf-btn-bg: transparent;
    --hf-btn-fg: var(--color-text-base, #173124);
    --hf-btn-border: rgba(23, 49, 36, 0.12);
    --hf-btn-shadow: none;
  }

  :where(.hf-btn--rounded) {
    border-radius: 999px;
  }

  :where(.hf-btn--text) {
    --hf-btn-bg: transparent;
    --hf-btn-fg: var(--color-text-base, #173124);
    --hf-btn-border: transparent;
    --hf-btn-shadow: none;
    padding-inline: 0.4rem;
  }

  :where(.hf-btn--xs) {
    min-height: 1.75rem;
    padding: 0.45rem 0.7rem;
    font-size: 0.75rem;
  }

  :where(.hf-btn--sm) {
    min-height: 2.25rem;
    padding: 0.58rem 0.8rem;
    font-size: 0.82rem;
  }

  :where(.hf-btn--md) {
    min-height: 2.75rem;
    padding: 0.72rem 1rem;
    font-size: 0.95rem;
  }

  :where(.hf-btn--lg) {
    min-height: 3.2rem;
    padding: 0.9rem 1.15rem;
    font-size: 1rem;
  }

  :where(.hf-btn--xl) {
    min-height: 3.6rem;
    padding: 1rem 1.4rem;
    font-size: 1.08rem;
  }

  :where(.hf-btn--loading) {
    pointer-events: none;
  }

  :where(.hf-btn__icon) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1em;
    height: 1em;
    flex-shrink: 0;
  }

  :where(.hf-btn__label) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  :where(.hf-btn__spinner) {
    width: 0.9em;
    height: 0.9em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 999px;
    animation: hf-btn-spin 0.8s linear infinite;
  }

  @keyframes hf-btn-spin {
    to {
      transform: rotate(360deg);
    }
  }
}
</style>
