# DoD Plan: `@rivet-kit/astro`

**Audit Reference:** [`docs/audits/astro.md`](../audits/astro.md)

---

## Workstreams & Checklist

### 1. Close Implementation & Parity Gaps

- [ ] **Align `DataTable.astro` (`#39`, `#43`, `#44`):** Import `formatCellValue` and `getNestedFieldValue` from `@rivet-kit/core` so array-valued fields format identically (`"a, b"`), and emit semantic `aria-sort` + `<button class="hf-data-table__sort-btn">` on sortable headers.
- [ ] **Align `MultiSelect.astro` (`#41`):** Fix WAI-ARIA `role="listbox"` placement directly on `<ul class="hf-multiselect__items">`, replace `<input type="checkbox">` inside `role="option"` with non-interactive `<span class="hf-multiselect__checkbox" aria-hidden="true">`, and support static `display="chip"` rendering.
- [ ] **Progressive Enhancement / Island Strategy:** Clearly document AND optionally provide lightweight zero-dependency client `<script>` progressive enhancement (or official Astro island wrappers) for `Dialog`, `Drawer`, `Tabs`, `Accordion`, `Password` visibility toggle, and `AppNavbar` mobile menu so static Astro sites have working disclosure interactions out of the box.
- [ ] **Eliminate Runtime Warning:** Fix `packages/astro/vitest.config.ts` / Astro test config so `23:52:22 [WARN] Missing pages directory: src/pages` no longer appears during test runs.

### 2. 100% Inline & External Documentation

- [ ] Add frontmatter JSDoc documentation to all `48` `.astro` components + `src/index.ts` (currently `1/51` documented), explicitly noting props, slots, and static SSR vs interactive behavior.
- [ ] Update `packages/astro/README.md` with clear static SSR vs interactive island pairing examples (React/Vue/Svelte/Solid islands inside Astro).

### 3. Coverage Measurement & 100% Test Coverage

- [ ] Enable coverage instrumentation in `packages/astro/package.json` (`test:coverage`) and `vitest.config.ts` (or measure TS frontmatter + HTML contract assertions for all 48 components).
- [ ] Add tests covering:
  - `Slider.astro` range mode (`--hf-slider-lo`, `--hf-slider-hi`, `Minimum`/`Maximum` labels, `aria-valuetext`).
  - `DataTable.astro` array cells, nested fields, empty state, and `aria-sort`.
  - `AppFooter.astro` & `AppNavbar.astro` full prop permutations.
  - Automated Axe-core / HTML accessibility validation on rendered Astro Container HTML for all 48 components.

### 4. E2E, Packaging Integrity & Cleanroom Blackbox

- [ ] Add Astro Container SSR rendering of all 48 components to `tests/blackbox/ssr-runner.mjs`.
- [ ] Tighten `scripts/run-blackbox-e2e.mjs` so Astro tarball validation explicitly verifies `dist/env.d.ts`, `dist/index.js`, `dist/style.css`, and all 48 `.astro` files instead of skipping checks via `pkg !== "astro"`.
- [ ] Add a cleanroom external Astro 5 project (`astro build` + `astro preview` + Playwright Axe & visual smoke test) installing packed `@rivet-kit/core` + `@rivet-kit/astro` `.tgz` tarballs.
- [ ] Add mutation testing for any TS helper modules in `packages/astro/src/`.

---

## Exit Verification Commands

```bash
npm run build --workspace=@rivet-kit/astro
npm run typecheck --workspace=@rivet-kit/astro
npm run lint
npm run test:coverage --workspace=@rivet-kit/astro
npm run test:blackbox
```
