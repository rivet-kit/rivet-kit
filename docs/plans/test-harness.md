# DoD Plan: `@rivet-kit/test-harness` (`apps/test-harness`)

**Audit Reference:** [`docs/audits/test-harness.md`](../audits/test-harness.md)

---

## Workstreams & Checklist

### 1. Decompose the 1,875-Line Boss-File (`docRegistry.tsx`) & Remove Stubs

- [ ] Split `src/docs/docRegistry.tsx` (`1,875` LOC / `62.5 KB`) into modular per-category files:
  - `src/docs/entries/forms.tsx`
  - `src/docs/entries/data.tsx`
  - `src/docs/entries/overlays.tsx`
  - `src/docs/entries/navigation.tsx`
  - `src/docs/entries/feedback.tsx`
  - `src/docs/entries/layout.tsx`
  - `src/docs/docRegistry.ts` (index barrel <= 60 LOC)
- [ ] Replace the 5 no-op `() => {}` handlers (lines `1321`, `1322`, `1570`, `1602`, `1641`) with stateful React preview wrappers so every interactive preview responds to user input.
- [ ] Hydrate component metadata from `rivet-kit-manifest.json` to prevent drift.

### 2. Expand Fixtures to All 48 Components

- [ ] Add fixture routes (routed via `?fixture=...` so existing visual regression header snapshots remain stable) covering the **28 currently untested components**:
  - `NavigationFixture.tsx`: `AppNavbar`, `AppFooter`, `Breadcrumb`, `Menu`, `Steps`, `Toolbar`, `Paginator`
  - `DisplayFixture.tsx`: `Avatar`, `Badge`, `Card`, `Chip`, `Divider`, `Image`, `PremiumBadge`, `StatsCard`, `Timeline`, `DataView`, `Carousel`
  - `FeedbackFixture.tsx`: `Toast`, `Message`, `InlineMessage`, `ProgressBar`, `ProgressSpinner`, `Skeleton`, `Fieldset`, `Panel`, `FloatLabel`, `Rating`, `Knob`, `Drawer`
- [ ] Add Playwright E2E + Axe WCAG 2.1 AA + visual regression tests covering all new fixtures plus `DocsPlayground` (`route === "docs"`).

### 3. Multi-Framework Browser Harness Support

- [ ] Add sibling Vite mount entrypoints (or dedicated multi-framework harness routes `/vue3.html`, `/svelte.html`, `/solid.html`, `/astro.html`) so Playwright E2E and Axe-core verify **Vue 3, Svelte 5, SolidJS, and Astro** in real Chromium alongside React — closing the #1 gap that let `#39`–`#43` slip past in-repo E2E.

### 4. Documentation & Unit Tests

- [ ] Add `apps/test-harness/README.md` explaining fixture routes, multi-framework mounts, and visual snapshot updates.
- [ ] Add JSDoc comments across all source files (`0/11` currently documented).
- [ ] Add Vitest unit tests for `DocsPlayground` and registry entry integrity (`48/48` components registered).

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/test-harness
npm run typecheck --workspace=@rivet-kit/test-harness
npm run lint
npm run test:a11y
npm run test:e2e
```
