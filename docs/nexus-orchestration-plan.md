# Rivet Kit — Nexus Orchestration Master Plan & Agentic Workflow

This document defines the agentic orchestration architecture to remediate all gaps identified in the [Quality Audit (2026-10-15)](file:///Users/rex-fab-alt/Documents/private/rivet-kit/docs/rivet_kit_quality_audit.md). It leverages **Nexus Orchestrator** to provide deterministic task scheduling, self-healing execution gates, context-budgeted onboarding, and state tracking.

---

## 1. Orchestration Architecture & Workflow Engine

```mermaid
graph TD
    Audit[Quality Audit 2026-10-15] --> PlanRegistry[Nexus Plans: PLAN-001..007]
    PlanRegistry --> TaskQueue[Task Database: orchestrator.json]
    TaskQueue --> Daemon[Nexus Daemon :63987 / MCP :63988]

    subgraph "Execution Pipeline"
        Daemon --> Wave1[Wave 1: Foundation & Core Contract]
        Wave1 --> Wave2[Wave 2: Design System & Styling Parity]
        Wave2 --> Wave3[Wave 3: Boss Files & Component Parity]
        Wave3 --> Wave4[Wave 4: Overlays & Accessibility APG]
        Wave4 --> Wave5[Wave 5: 100% Tests, E2E & A11y Gates]
        Wave5 --> Wave6[Wave 6: Docs, JSDoc & Landing Overhaul]
        Wave6 --> Wave7[Wave 7: Adapter Modernization Svelte 5/Astro/Solid]
    end

    subgraph "Self-Healing Execution Gate"
        AgentWorker[Agent / Subagent] --> Exec[Execute Task]
        Exec --> Verify{Verification Command Pass?}
        Verify -- No --> Retry[Self-Correction Loop: Up to 3 Turns]
        Retry --> Exec
        Verify -- Yes --> UpdateState[Promote Status to 'done' in Nexus DB]
    end
```

---

## 2. Plan Index & Wave Milestones

| Plan ID                                                                                     | Wave | Title                                               | Focus Area                                       |     Tasks     |   Target DoD Status    |
| :------------------------------------------------------------------------------------------ | :--: | :-------------------------------------------------- | :----------------------------------------------- | :-----------: | :--------------------: |
| [PLAN-001](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-001.md) |  1   | Foundation, Landing Honesty & Core Contract         | Ground truth claims, contract typing, CI gates   | TASK-001..005 |    🟢 Core Contract    |
| [PLAN-002](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-002.md) |  2   | Single Design System & Tailwind Elimination         | Tokenization, component CSS, Tailwind purge      | TASK-006..012 |  🟢 CSS Architecture   |
| [PLAN-003](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-003.md) |  3   | Boss File Split & Vue/React Architecture Parity     | 1-file-per-component, Vue core props, no any     | TASK-013..018 | 🟢 Architecture Parity |
| [PLAN-004](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-004.md) |  4   | Overlay Semantics, Accessibility & State Hardening  | Portal, focus traps, Toast lifecycle, APG        | TASK-019..022 |    🟢 WAI-ARIA APG     |
| [PLAN-005](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-005.md) |  5   | Testing to Definition of Done & Quality Gates       | 100% unit coverage, DOM parity, Playwright E2E   | TASK-023..030 | 🟢 100% Coverage Gate  |
| [PLAN-006](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-006.md) |  6   | Package Documentation, JSDoc & Landing Rebuild      | TSDoc on 52 prop files, package READMEs, landing | TASK-031..034 |    🟢 Documentation    |
| [PLAN-007](file:///Users/rex-fab-alt/Documents/private/rivet-kit/.claude/plans/PLAN-007.md) |  7   | Adapter Quarantine, Svelte 5 Modernization & Parity | Svelte 5 runes, Astro check, Solid build         | TASK-035..040 |   🟢 Multi-Framework   |

---

## 3. Nexus Orchestrator Integration Conventions

### 3.1 Policy Enforcement (`.nexus/policy.json`)

Every task must satisfy repository invariants before completion:

1. **TypeScript strictness:** No `any` casts or unverified shims.
2. **File Size Budget:** Maximum 500 lines per source file (`scripts/check-file-size.sh` / linter).
3. **No Unbundled CSS:** Zero Tailwind utility classes in library component files.
4. **Deterministic Verification:** Every task must pass its specific verification command.

### 3.2 State Management (`.claude/orchestrator.json`)

The central state machine maintains:

- `tasks`: Full metadata, dependency array (`deps`), active status (`todo`, `in-progress`, `done`, `blocked`), and verification command.
- `queue`: Topologically sorted list of executable tasks.
- `counters`: Sequential task and plan identifiers.

### 3.3 Autonomous Agent Execution Protocol

1. **Agent Claim:** Agent registers with Nexus daemon (`POST /api/ai-sessions`), inspects queue (`GET /api/tasks?status=queued`), and claims top unblocked task (`POST /api/tasks/{id}/claim`).
2. **Implementation:** Agent loads `.claude/tasks/TASK-NNN.md`, makes minimal required modifications according to specifications.
3. **Verification:** Agent executes `verificationCommand`. If failures occur, the self-healing loop provides error feedback and retries up to 3 turns.
4. **Promotion:** On success, agent updates `.claude/orchestrator.json` status to `"done"`, records diff summary, and notifies Nexus daemon (`PUT /api/tasks/{id}/status`).
