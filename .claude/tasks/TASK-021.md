---
id: TASK-021
planId: PLAN-004
title: "WAI-ARIA Keyboard Navigation & APG Patterns"
role: frontend
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T12:24:00Z
deps: [TASK-010, TASK-011]
verificationCommand: "npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3"
---

# TASK-021 — WAI-ARIA Keyboard Navigation & APG Patterns

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.5 & §8 P3.5) noted:
"Rating / Menu / Tabs / Accordion: keyboard navigation (arrow keys, Home/End) has not been verified anywhere."
Components lack standard WAI-ARIA Authoring Practices Guide (APG) patterns, preventing keyboard-only and screen reader navigation.

## Scope & Target Files

- `packages/react/src/components/Tabs.tsx`, `Accordion.tsx`, `Menu.tsx`, `Rating.tsx`, `Slider.tsx`, `MultiSelect.tsx`
- `packages/vue3/src/components/Tabs.vue`, `Accordion.vue`, `Menu.vue`, `Rating.vue`, `Slider.vue`, `MultiSelect.vue`

## Detailed Implementation Steps

1. **Tabs APG Pattern:**
   - ArrowRight / ArrowLeft (or ArrowDown / ArrowUp for vertical) moves active tab focus.
   - Home key selects first tab, End key selects last tab.
   - Add `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`.
2. **Accordion APG Pattern:**
   - ArrowDown / ArrowUp traverses accordion triggers.
   - Home / End navigates to first/last header.
   - Add `aria-expanded="true|false"` and `aria-controls`.
3. **Menu APG Pattern:**
   - Arrow navigation within menu items; Enter/Space activates item.
   - Add `role="menu"`, `role="menuitem"`, `aria-haspopup`.
4. **Rating & Slider APG Pattern:**
   - ArrowRight / ArrowUp increments value; ArrowLeft / ArrowDown decrements value.
   - Home sets to min, End sets to max.
   - Add `role="slider"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`.
5. Write unit tests for both React and Vue asserting keyboard navigation behavior.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react && npm test --workspace=@rivet-kit/vue3
```

## Definition of Done

- Full keyboard navigation (Arrow keys, Home, End, Enter, Space) and ARIA attributes functioning in React and Vue.
