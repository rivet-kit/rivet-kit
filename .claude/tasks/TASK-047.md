---
id: TASK-047
planId: PLAN-009
title: "AppNavbar Visual Polish, Prominent Theme Control Pill & Layout Optimization"
role: components/navbar
status: done
createdAt: 2026-10-16T11:45:00Z
completedAt: 2026-10-16T12:04:05Z
deps: [TASK-046]
verificationCommand: "npm run test --workspace=@rivet-kit/react && npm run lint"
---

## Objective

Fix all navbar visual and functional issues:

1. Provide a clear, prominent, high-contrast theme control pill showing icon + state text ("Dark" / "Light").
2. Fix responsive wrapping so the 5 framework toggles and nav links never clip or cause awkward double-row wrapping.
3. Fix icon-only button dimensions and CSS rules.
4. Ensure mobile drawer parity with dedicated theme and locale controls.
