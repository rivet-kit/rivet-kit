<template>
  <div class="hf-card">
    <div v-if="$slots.title" class="hf-card__title">
      <slot name="title" />
    </div>
    <div class="hf-card__content">
      <slot name="content" />
      <slot />
    </div>
  </div>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for the full
   reasoning (Tailwind v4 layer ordering + Vue scoped-style specificity).
   Without this, .hf-card__title/__content's unlayered `color:` always beat
   a consumer's Tailwind text-color utility (e.g. `text-white`) regardless
   of specificity, forcing this card's own default text color even on a
   dark card background — see issue #282 (near-invisible headings on
   apps/growers Settings, a dark bg-slate-900 Card). */
@layer properties, theme, base, components, utilities;

@layer components {
:where(.hf-card) {
  width: 100%;
  border: 1px solid rgba(23, 49, 36, 0.1);
  border-radius: 1.1rem;
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 0 12px 28px rgba(17, 32, 22, 0.06);
  overflow: hidden;
}

:where(.hf-card__title) {
  padding: 1rem 1.1rem 0.35rem;
  font-weight: 700;
  color: var(--color-text-base, #173124);
}

:where(.hf-card__content) {
  padding: 0.8rem 1.1rem 1.1rem;
  color: var(--color-text-soft, #355645);
}
}
</style>
