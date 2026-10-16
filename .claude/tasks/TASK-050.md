---
id: TASK-050
planId: PLAN-009
title: "Multi-Domain Interactive Playground with Comprehensive Live Use-Cases"
role: landing/playground
status: done
createdAt: 2026-10-16T11:45:00Z
completedAt: 2026-10-16T12:09:30Z
deps: [TASK-046, TASK-048]
verificationCommand: "npm run build --workspace=@rivet-kit/landing && npm run test:parity"
---

## Objective

Provide comprehensive interactive use cases across multiple component domains in `PlaygroundSection.tsx`:

1. **Forms & Inputs Domain**: Text input, Number input, Password with mask toggle, Select, ToggleSwitch, Slider, Rating.
2. **Data & Metrics Domain**: StatsCards with dynamic icons, Circular Knob gauge, ProgressBar, Tag, Badge.
3. **Overlays & Panels Domain**: Dialog trigger, Drawer trigger, Fieldset toggle, Tabs with active state.
4. **Feedback Domain**: Interactive Toasts with variable severities (success, info, warn, error).
5. Dynamic framework toggle updating code examples and package targets in real time.
