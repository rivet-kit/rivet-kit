# DoD Plan: `@rivet-kit/core`

**Audit Reference:** [`docs/audits/core.md`](../audits/core.md)

---

## Workstreams & Checklist

### 1. Packaging & Tarball Integrity (Functional / Cleanroom)

- [ ] Exclude test files (`src/**/*.test.ts`, `src/__tests__/**`) in `packages/core/tsconfig.build.json` so `dist/types/icons/glyphs.test.d.ts` and `iconRegistry.test.d.ts` no longer leak into published tarballs.
- [ ] Add an automated check in `scripts/run-blackbox-e2e.mjs` asserting zero `*.test.d.ts` / `*.spec.d.ts` files exist inside any packed `.tgz`.
- [ ] Audit `package.json` `exports` for `./tailwind-theme.css` and `./theme-dark.css` so every emitted CSS file is intentionally exported or internal.
- [ ] Complete `#37`: configure `NPM_TOKEN` (or npm OIDC Trusted Publishing) and verify `npm view @rivet-kit/core version --registry https://registry.npmjs.org` returns the published version anonymously.

### 2. Architecture & Boss-File Decomposition (Design / Performance)

- [ ] Split `packages/core/src/styles/components/extended.css` (`881` LOC) into dedicated per-component stylesheets (`carousel.css`, `dataview.css`, `fieldset.css`, `floatlabel.css`, `image.css`, `knob.css`, `multiselect.css`, `panel.css`, `progressbar.css`, `progressspinner.css`, `skeleton.css`, `steps.css`, `timeline.css`, `toolbar.css`) and register them in `packages/core/scripts/build-css.mjs`.
- [ ] Split `packages/core/src/styles/components/navbar.css` (`423` LOC) into `navbar.css` (desktop/core) and `navbar-mobile.css` (mobile drawer).
- [ ] Add proper CSS minification (e.g. Lightning CSS or clean minifier step in `build-css.mjs`) to keep `dist/style.css` comfortably under `75 KB` uncompressed despite dual `.hf-*` / `.rk-*` selectors.
- [ ] Extract shared framework-agnostic utilities into `@rivet-kit/core/src/utils/`:
  - [ ] `createToastStore()` (replaces duplicated store implementations in React, Vue 3, Svelte 5, SolidJS; supports per-instance creation for SSR request isolation).
  - [ ] `themeManager.ts` (`initTheme`, `applyTheme`, `toggleTheme`, `prefers-color-scheme` listener).

### 3. Inline & External Documentation

- [ ] Add JSDoc module headers and symbol comments to `src/icons/glyphs.base.ts`, `src/icons/glyphs.extended.ts`, `src/icons/glyphs.ts`, and `src/theme/rivetPreset.ts`.
- [ ] Add section headers to `theme.css`, `theme-dark.css`, and split component CSS modules.
- [ ] Update `packages/core/README.md` to document all exported utilities (`applyFloatingPosition`, `computeFloatingPosition`, `sortTableRows`, `formatCellValue`, `getNestedFieldValue`, `createToastStore`, `themeManager`, `lockBodyScroll`, `trapFocus`).

### 4. 100% Test Coverage & Build Script Tests

- [ ] Cover the remaining `3.01%` uncovered branches in `src/utils/dataTableUtils.ts` (lines 104–105) and `src/utils/focusTrap.ts` (lines 24–29) to reach **100% Stmts / 100% Branches / 100% Funcs / 100% Lines**.
- [ ] Add unit tests for `createToastStore`, `themeManager`, `scripts/build-css.mjs`, and `scripts/export-manifest.mjs`.
- [ ] Raise `packages/core/vitest.config.ts` coverage thresholds to `100` across all 4 metrics.

### 5. 100% Mutation Testing

- [ ] Expand `stryker.config.json` to mutate ALL runtime TS files in `packages/core/src/`: `utils/*.ts`, `icons/iconRegistry.ts`, `icons/glyphs.ts`, `theme/rivetPreset.ts`.
- [ ] Kill surviving mutants in `dataTableUtils.ts` (currently `82.61%`), `floatingPosition.ts` (`92.19%`), `scrollLock.ts` (`88.89%`), and `focusTrap.ts` (`94.34%`) until every mutated file reaches `>= 95%` (target `100%` excluding equivalent mutants).

### 6. E2E & Cleanroom Blackbox Verification

- [ ] Add a cleanroom test runner (`scripts/run-cleanroom-blackbox.mjs`) that creates a fresh temp directory outside the repo, installs the packed `@rivet-kit/core` `.tgz`, imports ESM + CJS + `./style.css` + `./theme.css`, runs `tsc --noEmit`, and runs a Playwright check verifying computed light/dark tokens + focus trap + scroll lock.

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/core
npm run typecheck --workspace=@rivet-kit/core
npm run lint
npm run test:coverage --workspace=@rivet-kit/core
npm run test:mutation
npm run test:blackbox
```
