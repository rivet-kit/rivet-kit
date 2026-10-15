---
id: TASK-031
planId: PLAN-006
title: "JSDoc Documentation for Every Core Component Prop"
role: core/docs
status: todo
createdAt: 2026-10-15T08:30:00Z
deps: [TASK-004]
verificationCommand: "npm run typecheck --workspace=@rivet-kit/core"
---

# TASK-031 — JSDoc Documentation for Every Core Component Prop

## Context

The Quality Audit (`docs/rivet_kit_quality_audit.md`, §1, §6 & §8 P5.1) revealed:
"JSDoc coverage: core 1/60, react 1/46, vue3 15/64, adapters 0/24. The 52 core *.types.ts files (the 'single source of truth') have no prop descriptions, so IDE hovers show nothing."
When developers consume Rivet Kit in VS Code or WebStorm, hover tooltips and autocomplete offer no documentation or usage guidance.

## Scope & Target Files

- `packages/core/src/components/*.types.ts` (all 52 files lacking JSDoc)

## Detailed Implementation Steps

1. Run `grep -L '/\*\*' packages/core/src/components/*.types.ts` to locate all undocumented prop interfaces.
2. For every exported interface and property, add comprehensive TSDoc / JSDoc comments:
   - Component description summary.
   - For every prop: description, `@default` value, and allowed types.
   - For callbacks: parameter descriptions and return values.
   - Provide `@example` code block demonstrating typical usage.
     Example:
   ```ts
   /**
    * Props for the Rivet Kit Button component.
    */
   export interface BaseButtonProps {
     /**
      * Visual semantic color scheme.
      * @default 'primary'
      */
     severity?: ComponentSeverity;
     /**
      * Size variant of the button.
      * @default 'md'
      */
     size?: ComponentSize;
     /**
      * Whether the button displays a loading spinner and disables user interaction.
      * @default false
      */
     loading?: boolean;
   }
   ```
3. Run core typecheck to ensure doc comment tags are valid TSDoc.

## Verification Command

```bash
npm run typecheck --workspace=@rivet-kit/core
```

## Definition of Done

- 100% of core `*.types.ts` files contain complete TSDoc descriptions for every exported property.
- IDE tooltips in React, Vue, and consumers show rich documentation and defaults.
