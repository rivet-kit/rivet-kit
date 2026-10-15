---
id: TASK-026
planId: PLAN-005
title: "Cross-Framework Visual & DOM Parity Test Suite"
role: parity/qa
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-013, TASK-014, TASK-016, TASK-025]
verificationCommand: "npm run test:parity"
---

# TASK-026 — Cross-Framework Visual & DOM Parity Test Suite

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §5 & §8 P4.4) identified:
"Cross-framework parity: none. Nothing asserts that the React and Vue DOM output match for the same props."
A core value proposition of Rivet Kit is an interchangeable component API across frameworks. Without automated parity testing, DOM tags, CSS classes, and ARIA roles drift silently.

## Scope & Target Files

- `tests/parity/` (new test suite)
- `tests/parity/button.parity.test.ts`
- `tests/parity/badge.parity.test.ts`
- `tests/parity/card.parity.test.ts`
- `tests/parity/dialog.parity.test.ts`
- `package.json`

## Detailed Implementation Steps

1. Create a parity test runner using Vitest and JSDOM:
   - Mount React component with test props: `render(<Button severity="success" size="lg">Submit</Button>)`.
   - Mount Vue component with identical props: `mount(Button, { props: { severity: 'success', size: 'lg' }, slots: { default: 'Submit' } })`.
2. Assert DOM structure equivalence:
   - Root element tag name matches (`BUTTON`).
   - Root CSS classes match (`hf-btn`, `hf-btn--success`, `hf-btn--lg`).
   - ARIA roles, attributes, and states match (`aria-busy`, `aria-disabled`).
   - Text content matches.
3. Write parity specs for: Button, Badge, Card, Tag, Chip, Avatar, Dialog, Accordion, Tabs.
4. Add `"test:parity": "vitest run --config vitest.parity.config.ts"` to `package.json`.

## Verification Command

```bash
npm run test:parity
```

## Definition of Done

- Cross-framework parity suite executes across core components and asserts identical DOM output.
