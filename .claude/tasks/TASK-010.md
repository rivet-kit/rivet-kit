---
id: TASK-010
planId: PLAN-002
title: "Remove Tailwind Utilities from React Components — Phase A: Form Controls"
role: react
status: done
createdAt: 2026-10-15T08:30:00Z
completedAt: 2026-10-15T11:23:00Z
deps: [TASK-008, TASK-009]
verificationCommand: "npm test --workspace=@rivet-kit/react"
---

# TASK-010 — Remove Tailwind Utilities from React Components — Phase A: Form Controls

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §2.1 & §8 P2.3) found that React components use ~150 Tailwind utilities (`flex`, `text-xs`, `text-gray-500`, `bg-gray-800`, `px-3`, `rounded-lg`), but Tailwind is NOT shipped. Consumers without Tailwind get broken form inputs with collapsed padding, missing focus rings, and broken layouts.

## Scope & Target Files

- `packages/react/src/components/Button.tsx`
- `packages/react/src/components/InputText.tsx`
- `packages/react/src/components/Checkbox.tsx`
- `packages/react/src/components/ToggleSwitch.tsx`
- `packages/react/src/components/Select.tsx`
- `packages/react/src/components/Slider.tsx`
- `packages/react/src/components/RadioButton.tsx`
- `packages/react/src/components/InputNumber.tsx`
- `packages/react/src/components/Password.tsx`

## Detailed Implementation Steps

1. Inspect each form component for Tailwind class names (e.g. `w-full`, `rounded-lg`, `border-gray-300`, `focus:ring-2`, `px-3`, `py-2`, `text-sm`, `transition-all`).
2. Replace them with standard Rivet Kit class names defined in core CSS:
   - `hf-btn`, `hf-btn--${severity}`, `hf-btn--${size}`, `hf-btn--loading`
   - `hf-input`, `hf-input--invalid`, `hf-input--${size}`
   - `hf-checkbox`, `hf-checkbox__box`, `hf-checkbox__icon`
   - `hf-switch`, `hf-switch__slider`
   - `hf-select`, `hf-slider`, `hf-radio`, `hf-inputnumber`, `hf-password`
3. Ensure components rely strictly on CSS variables for colors, borders, and transitions from `@rivet-kit/core/theme.css`.
4. Run React tests to confirm rendering and interactions remain 100% functional.

## Verification Command

```bash
npm test --workspace=@rivet-kit/react
```

## Definition of Done

- Zero Tailwind utility classes in React form components.
- Form controls render with proper padding, focus states, and sizes using core CSS classes.
