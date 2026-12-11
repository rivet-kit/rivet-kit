# DoD Plan: `@rivet-kit/landing` (`apps/landing`)

**Audit Reference:** [`docs/audits/landing.md`](../audits/landing.md)

---

## Workstreams & Checklist

### 1. Restore Real Type Safety (Eliminate `// @ts-nocheck`)

- [ ] Remove `// @ts-nocheck` from all **9** bypassed files:
  - `src/App.tsx`
  - `src/data/components.ts`
  - `src/data/features.ts`
  - `src/sections/ArchitectureSection.tsx`
  - `src/sections/CatalogSection.tsx`
  - `src/sections/ComparisonSection.tsx`
  - `src/sections/HeroSection.tsx`
  - `src/sections/IconBrowserSection.tsx`
  - `src/sections/PlaygroundSection.tsx`
- [ ] Fix every surfaced TypeScript strict error cleanly without `as any` or `@ts-ignore`.
- [ ] Add an `oxlint` or CI check forbidding `// @ts-nocheck` in `apps/landing/src`.

### 2. Fix GitHub Pages Deployment & Playground Stub

- [ ] Fix `.github/workflows/deploy-pages.yml` failure (`48665847933`: `No artifacts named "github-pages" were found`) — verify `actions/upload-pages-artifact@v3` runs cleanly with `path: apps/landing/dist` and proper `concurrency` / `permissions: { pages: write, id-token: write }` so `Deploy Landing Page to GitHub Pages` succeeds on every push to `main`.
- [ ] Fix stub handler in `src/sections/PlaygroundSection.tsx:261` (`<Chip label="Encrypted" removable onRemove={() => {}} />`) by wiring real stateful chip removal + reset button.

### 3. Decompose Boss-Files & Single Source of Truth

- [ ] Replace the duplicated `645`-line `src/data/components.ts` with a thin typed wrapper consuming `rivet-kit-manifest.json` + concise category/description metadata modules (`src/data/catalogMeta.ts`).
- [ ] Split `src/sections/PlaygroundSection.tsx` (`498` LOC) into focused demo panels (`PlaygroundForms.tsx`, `PlaygroundOverlays.tsx`, `PlaygroundData.tsx`, `PlaygroundFeedback.tsx`).
- [ ] Lazy-load heavy interactive sections (`PlaygroundSection`, `IconBrowserSection`) with `React.lazy` + `Suspense` to reduce initial JS bundle size (currently `336.11 KB` / `97.80 KB` gzip).

### 4. Documentation, Unit Tests & Playwright E2E/Axe

- [ ] Add `apps/landing/README.md` and JSDoc comments across all `src/` modules (`0/14` currently documented).
- [ ] Add Vitest unit tests (`test` and `test:coverage` scripts in `apps/landing/package.json`) covering catalog search/filtering, icon browser copy/filter, theme toggle, and playground interactions to `100%` coverage.
- [ ] Add Playwright E2E + Axe WCAG 2.1 AA + visual regression tests (`e2e/landing.spec.ts`) verifying desktop & mobile viewports, dark & light themes, zero console errors, and zero Axe violations.

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/landing
npm run typecheck --workspace=@rivet-kit/landing
npm run lint
npm run test:coverage --workspace=@rivet-kit/landing
```
