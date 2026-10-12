<script setup lang="ts">
import { computed } from 'vue'
import { getLegalDocument, LEGAL_OPERATOR, type LegalOperator, type LegalPageKind } from '../legal'

/**
 * Renders one of the shared legal texts (#248) — the same component and
 * content in apps/marketing and apps/matrix-app, so the two can never drift.
 */
const props = withDefaults(
  defineProps<{
    kind: LegalPageKind
    locale: string
    operator?: LegalOperator
  }>(),
  { operator: () => LEGAL_OPERATOR },
)

const doc = computed(() => getLegalDocument(props.kind, props.locale, props.operator))
</script>

<template>
  <article class="hf-legal">
    <h1 class="hf-legal__title">{{ doc.title }}</h1>
    <p class="hf-legal__updated">{{ doc.updated }}</p>
    <p v-if="doc.notice" class="hf-legal__notice">{{ doc.notice }}</p>
    <p v-if="doc.incompleteNote" class="hf-legal__incomplete" role="status">{{ doc.incompleteNote }}</p>

    <section v-for="section in doc.sections" :key="section.heading" class="hf-legal__section">
      <h2 class="hf-legal__heading">{{ section.heading }}</h2>
      <template v-for="(block, index) in section.blocks" :key="index">
        <p v-if="block.kind === 'p'" class="hf-legal__text">{{ block.text }}</p>
        <ul v-else-if="block.kind === 'list'" class="hf-legal__list">
          <li v-for="item in block.items" :key="item">{{ item }}</li>
        </ul>
        <address v-else class="hf-legal__address">
          <span v-for="line in block.lines" :key="line">{{ line }}<br /></span>
        </address>
      </template>
    </section>
  </article>
</template>

<style scoped>
@layer components {
:where(.hf-legal) {
  max-width: 46rem;
  margin: 0 auto;
  color: var(--color-text-base, inherit);
  line-height: 1.65;
}
:where(.hf-legal__title) {
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  margin-bottom: 0.25rem;
}
:where(.hf-legal__updated) {
  font-size: 0.875rem;
  opacity: 0.7;
  margin-bottom: 1.5rem;
}
:where(.hf-legal__notice),
:where(.hf-legal__incomplete) {
  font-size: 0.875rem;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  margin-bottom: 1.5rem;
  border: 1px solid var(--color-border-subtle, rgba(127, 127, 127, 0.3));
}
:where(.hf-legal__incomplete) {
  border-color: rgba(245, 158, 11, 0.5);
  background: rgba(245, 158, 11, 0.1);
}
:where(.hf-legal__section) {
  margin-bottom: 1.75rem;
}
:where(.hf-legal__heading) {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}
:where(.hf-legal__text) {
  margin-bottom: 0.75rem;
  overflow-wrap: anywhere;
}
:where(.hf-legal__list) {
  list-style: disc;
  padding-left: 1.25rem;
  margin-bottom: 0.75rem;
}
:where(.hf-legal__address) {
  font-style: normal;
  margin-bottom: 0.75rem;
}
}
</style>
