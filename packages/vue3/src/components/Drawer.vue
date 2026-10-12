<script setup lang="ts">
/**
 * Drawer — slide-in panel anchored to an edge of the viewport, with a
 * click-to-dismiss backdrop. Modeled after Dialog.vue's visible/backdrop
 * pattern but anchored to a screen edge instead of centered.
 *
 * Props:
 * - `visible` (boolean) — controls open/closed state.
 * - `position` ("bottom" | "top" | "left" | "right", default "bottom").
 *
 * Emits: `update:visible` — fired with `false` when the backdrop is clicked.
 * Slots: `header` (optional), default (body content).
 */
withDefaults(
  defineProps<{
    visible?: boolean;
    position?: "bottom" | "top" | "left" | "right";
  }>(),
  {
    position: "bottom",
  },
);

const emit = defineEmits<{ "update:visible": [value: boolean] }>();
</script>

<template>
  <div
    v-if="visible"
    class="hf-drawer"
    :class="`hf-drawer--${position}`"
    role="dialog"
    aria-modal="true"
  >
    <div class="hf-drawer__backdrop" @click="emit('update:visible', false)" />
    <div class="hf-drawer__panel">
      <div v-if="$slots.header" class="hf-drawer__header">
        <slot name="header" />
      </div>
      <div class="hf-drawer__content">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-drawer) {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: flex;
  }

  :where(.hf-drawer__backdrop) {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
  }

  :where(.hf-drawer__panel) {
    position: relative;
    background: var(--color-surface-raised, #fff);
    color: var(--color-text-base, #173124);
    box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.3);
    max-height: min(80vh, 640px);
    overflow-y: auto;
    padding: 1rem 1.25rem 1.25rem;
  }

  :where(.hf-drawer--bottom) {
    align-items: flex-end;
  }
  :where(.hf-drawer--bottom) :where(.hf-drawer__panel) {
    width: 100%;
    border-radius: 1rem 1rem 0 0;
  }

  :where(.hf-drawer--top) {
    align-items: flex-start;
  }
  :where(.hf-drawer--top) :where(.hf-drawer__panel) {
    width: 100%;
    border-radius: 0 0 1rem 1rem;
  }

  :where(.hf-drawer--left) {
    justify-content: flex-start;
  }
  :where(.hf-drawer--left) :where(.hf-drawer__panel) {
    height: 100%;
    max-height: none;
    width: min(85vw, 360px);
  }

  :where(.hf-drawer--right) {
    justify-content: flex-end;
  }
  :where(.hf-drawer--right) :where(.hf-drawer__panel) {
    height: 100%;
    max-height: none;
    width: min(85vw, 360px);
  }

  :where(.hf-drawer__header) {
    font-weight: 600;
    margin-bottom: 0.75rem;
  }
}
</style>
