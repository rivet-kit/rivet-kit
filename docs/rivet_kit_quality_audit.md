# Rivet Kit — Quality Audit (2026-10-15)

Every figure below was measured on `main` at `2e17b40` with the commands in the appendix.

> [!CAUTION]
> **Short answer: the kit is not production-ready.** Vue 3 is the most mature package. React is about half done: 9 components have no CSS at all and the rest depend on Tailwind, which is not shipped. Astro, Svelte and Solid are unverified shells that have never been compiled. The landing page overstates the real state.

---

## 0. Corrections to what I told you earlier

My earlier summaries overstated several things. Here is what is actually true:

| Earlier claim                                                           | Reality                                                                                                                                                   |
| :---------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "5 framework adapters ready" (landing stat, catalog table says "Ready") | Astro, Svelte and Solid each have **7 components**, have **0 tests**, and **`astro` and `svelte` are not even installed**. They have never been compiled. |
| "Typecheck passes for all 6 packages"                                   | It passes only because `env.d.ts` declares `*.svelte` as `unknown` and `*.astro` as a loose function. No `.svelte` or `.astro` file is ever type-checked. |
| "Svelte 5 runes" (landing text)                                         | All Svelte components use the **legacy Svelte 4 `export let` syntax**.                                                                                    |
| "All types come from `@rivet-kit/core`"                                 | **36 of 57** Vue components still declare their own props locally. React still has **6 `any`**.                                                           |
| "Interactive framework switcher"                                        | The landing page renders **React only**. The switcher just swaps a code-snippet string; the UI even says "Simulating…".                                   |
| "100% interchangeable API"                                              | Not true. Example: React `Card` takes `title`/`subtitle` props, Vue `Card` takes slots only. See §2.                                                      |

---

## 1. Scorecard against your Definition of Done

| DoD criterion                  |          core          |            react             |                  vue3                  | astro / svelte / solid | landing |
| :----------------------------- | :--------------------: | :--------------------------: | :------------------------------------: | :--------------------: | :-----: |
| 100% functional                |           🟡           |              🔴              |                   🟡                   |           🔴           |   🔴    |
| No design issues               |  🔴 (CSS duplicated)   |              🔴              |                   🟡                   |           🔴           |   🔴    |
| 100% unit coverage             | 🔴 (only icons tested) | 🔴 **58% stmt / 48% branch** | 🟡 **94% / 83%** (own 100% gate fails) |       🔴 **0%**        |  🔴 0%  |
| No gaps / stubs / placeholders |           🟢           |              🟡              |                   🟢                   |           🔴           |   🔴    |
| Documented (README / site)     |      🔴 no README      |         🔴 no README         |              🔴 no README              |           🔴           |    –    |
| In-code docs (JSDoc)           |   🔴 **1/60 files**    |         🔴 **1/46**          |              🟡 **15/64**              |      🔴 **0/24**       |    –    |
| E2E tested                     |        🔴 none         |           🔴 none            |                🔴 none                 |        🔴 none         | 🔴 none |
| Mutation tested                |     🔴 no tooling      |              🔴              |                   🔴                   |           🔴           |    –    |
| No warnings                    |      🟢 oxlint 0       |              🟢              | 🟡 (Vue `inject()` warnings in tests)  | 🟢 (not really linted) |   🟢    |
| No type issues                 |           🟢           |         🔴 6× `any`          |     🟡 1× `any` + `eslint-disable`     |   🔴 masked by shims   |   🟢    |

Legend: 🟢 meets DoD · 🟡 partial · 🔴 fails

---

## 2. Design and functional defects (why the landing page looks broken)

### 2.1 React styling is fundamentally incomplete — **Critical**

- **Tailwind classes, but no Tailwind.** React components use about 150 Tailwind utilities (`flex` ×23, `text-xs` ×12, `text-gray-500/400` ×14, `bg-gray-800`, `px-3`, `rounded-lg`, …). Tailwind is **not a dependency of any package**. Consumers get none of these styles, so paddings, gaps and colours collapse. This is the main cause of the "paddings not good" problem.
- **Mixed light and dark palettes.** The utilities mix `text-gray-800`/`bg-gray-100` (light) with `bg-gray-800`/`text-gray-200` (dark) inside the same library, so there is no coherent theme.
- **Classes with no CSS at all.** These React classes are used but defined nowhere:
  `hf-accordion*`, `hf-avatar`, `hf-badge`, `hf-chip`, `hf-dialog*` (backdrop, panel, header, content, footer), `hf-drawer__content`, `hf-menu`, `hf-rating`, `hf-stats-card`, `hf-toast`, `hf-navbar__custom-actions`, `hf-footer__recaptcha`, plus every `rk-*` class (`rk-card`, `rk-tabs`, `rk-steps`, `rk-timeline`, `rk-panel`, `rk-toolbar`, …).
  As a result, **Dialog has no backdrop or positioning, Toast has no stacking or position, Badge/Chip/Avatar/Rating/StatsCard render as plain text**.

### 2.2 Button contract and CSS mismatch — **High**

- Core defines **both** `variant` (`primary|secondary|success|danger|ghost|link`) and `severity` (`…|warning|info`) with overlapping but different values. Badge uses `"warn"`, Button uses `"warning"`.
- CSS exists only for `secondary, success, danger, ghost` plus sizes. **`primary` (as a modifier), `link`, `warning` and `info` have no styles.**
- `ButtonSize` contains duplicate aliases (`sm|small`, `lg|large`).
- `BaseBadgeProps.severity` and `size` are typed `... | string`, which collapses the union and disables type checking.

### 2.3 Hard-coded light-theme colours in Vue — **High**

For example, `Card.vue` uses `background: rgba(255,255,255,0.72)` with dark-green text. These are hard-coded, not tokens, so cards look wrong on dark backgrounds. The same pattern appears across scoped Vue styles.

### 2.4 Cross-framework API drift — **High**

| Component                               | React                                         | Vue 3                           | Drift                        |
| :-------------------------------------- | :-------------------------------------------- | :------------------------------ | :--------------------------- |
| Card                                    | `title`, `subtitle`, `header`, `footer` props | slots only                      | not interchangeable          |
| Core `BaseCardProps`                    | has both `subTitle` **and** `subtitle`        | –                               | ambiguous contract           |
| Select / Slider / Rating / ToggleSwitch | `onChange(value)`                             | `v-model` / `update:modelValue` | acceptable, but undocumented |
| 36 Vue components                       | –                                             | local `interface Props`         | contract not shared          |

### 2.5 Accessibility and behaviour gaps — **High**

- **Dialog (React and Vue):** no Escape-to-close (Vue has zero matches), no focus trap, no focus return, no body scroll lock, no portal.
- **Toast (React):** `setTimeout` has no `clearTimeout`, so timers leak on unmount and there is no pause on hover. Vue tests also print `inject() can only be used inside setup()` warnings.
- **Rating / Menu / Tabs / Accordion:** keyboard navigation (arrow keys, Home/End) has not been verified anywhere.
- **Select** is a native `<select>`, which is fine, but `MultiSelect` (React) is 6% covered and typed `any`.

### 2.6 Astro / Svelte / Solid adapters — **Critical (stub-grade)**

- Only 7 of roughly 45 components each.
- `astro` and `svelte` are **not dependencies**, so these files have never been compiled.
- They emit classes that do not exist in core CSS: `hf-badge*`, `hf-card__body`, `hf-navbar__nav`, `hf-stats-card*`.
- Astro components use Tailwind utilities, which are not shipped (same problem as React).
- `Button` renders the `icon` prop as **raw text** instead of an `HfIcon`, and ignores `variant`.
- `HfIcon` in these adapters supports external paths only. **None of the 47 built-in glyphs are available.**
- Solid's `[key: string]: unknown` index signature swallows typos; the Svelte `env.d.ts` hides every error.
- No build step, no `dist`. `package.json` points `main` at `.ts` source, so the packages are not consumable from npm.

### 2.7 Landing page — **High**

- About 9 of the "Ready" cells in the catalog DataTable are false.
- The switcher does not render other frameworks.
- The page relies on its own hand-rolled utility CSS (`index.css`, 702 LOC) to patch over missing component styles. That masks library defects instead of exposing them.

---

## 3. Boss files (hard to read or maintain)

| File                                         |    LOC | Problem                                                                                                                                                            | Proposed split                                                                          |
| :------------------------------------------- | -----: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| `apps/landing/src/App.tsx`                   |   1169 | entire site in one component                                                                                                                                       | `sections/Hero`, `Comparison`, `Icons`, `Playground`, `Catalog` + `data/*.ts`           |
| `packages/{core,react}/src/style.css`        | 974 ×2 | **byte-identical duplicate**                                                                                                                                       | one source in core, split per component (`button.css`, `card.css`, …)                   |
| `packages/{vue3,react}/src/theme/theme.css`  | 193 ×2 | identical duplicate                                                                                                                                                | move to `@rivet-kit/core/theme.css`                                                     |
| `packages/vue3/src/components/HfIcon.vue`    |    644 | 47 hand-written glyph branches                                                                                                                                     | glyph **data** in core (`icons/glyphs/*.ts`); each adapter renders the data generically |
| `packages/react/src/components/HfIcon.tsx`   |    445 | same glyphs duplicated in a `switch`                                                                                                                               | same as above, so glyphs drift is impossible                                            |
| `packages/vue3/src/components/AppNavbar.vue` |    358 | layout, mobile menu and locale in one file                                                                                                                         | extract `NavbarMobileMenu`, `LocaleSelect`                                              |
| `packages/vue3/src/components/DataTable.vue` |    340 | render function, sort, filter, paginate                                                                                                                            | extract `useSort`, `useFilter`, `usePagination` (or move the logic to core)             |
| React multi-component files                  |      – | `Image.tsx`→Carousel, `Menu.tsx`→Paginator, `Steps.tsx`→Timeline, `DataTable.tsx`→Column+DataView, `ProgressBar.tsx`→Spinner+Skeleton, `Message.tsx`→InlineMessage | **one component per file**, mirroring Vue                                               |

---

## 4. Stubs, placeholders, TODOs, unlinked features

- **No literal `TODO`/`FIXME`** strings in source. 🟢
- **Placeholder behaviour:**
  - Landing "Simulating …" texts.
  - The fake "Ready" matrix and the "277 / 277" metric are hard-coded.
  - The newsletter submit only fires a toast.
- **Unlinked features:**
  - `registerIcon` / `isSvgPath` in core are not wired into the Astro/Svelte/Solid built-in glyphs.
  - `IconDefinition.stroke` and `strokeWidth` are declared but **never read** by any renderer.
  - `BaseHfIconProps.token` is `string`, not `IconToken`.
  - `vue3/src/compat.ts` (226 LOC) is not exported by name or documented.
  - React `rivetPreset.ts` is not documented.
- **Missing React parity:**
  - React lacks a separate `AccordionHeader`/`AccordionContent`, `TabList` semantics parity, and composables like `useAppBreakpoints` (exists but **7% covered**).
  - Vue has 57 component files, React 40.

---

## 5. Missing tests

| Area                   | State                                                                                                                                                                                                                               |
| :--------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React                  | **one** test file (20 smoke tests). Files under 35% coverage: AppNavbar 5%, MultiSelect 6%, InputNumber 10%, AppFooter 12.5%, Image/Carousel 13%, Password, RadioButton, Slider 33%, HfIcon 34%. Branch coverage is 0% on 10 files. |
| Vue 3                  | 94% stmt / 83% branch. A 100% threshold is configured but **fails**, and CI runs `test`, not `test:coverage`, so the gate is never enforced.                                                                                        |
| Core                   | only `iconRegistry` is tested. Theme tokens and type contracts have no tests (no `expectTypeOf` contract tests).                                                                                                                    |
| Astro / Svelte / Solid | 0 tests, no test runner configured.                                                                                                                                                                                                 |
| Cross-framework parity | none. Nothing asserts that the React and Vue DOM output match for the same props.                                                                                                                                                   |
| Visual regression      | none.                                                                                                                                                                                                                               |
| Accessibility (axe)    | none.                                                                                                                                                                                                                               |
| **E2E**                | **no Playwright or Cypress at all.**                                                                                                                                                                                                |
| **Mutation**           | **no Stryker** (or equivalent) anywhere.                                                                                                                                                                                            |

---

## 6. Documentation

- **No package README** in any of the 6 packages; npm/GitHub Packages pages will be empty.
- **JSDoc coverage:** core 1/60, react 1/46, vue3 15/64, adapters 0/24. The 52 core `*.types.ts` files (the "single source of truth") have **no prop descriptions**, so IDE hovers show nothing.
- No docs site and no per-component usage pages, Storybook or Histoire.
- The root README's comparison claims (e.g. "45+ components across Vue 3 + React + Astro") are only true for Vue.
- `CHANGELOG.md` exists only for react and vue3.

---

## 7. Root causes

1. **There is no single styling source.** Each package invented its own approach (Vue scoped CSS, React Tailwind plus partial global CSS, adapters with nonexistent classes).
2. **The contract is only partially adopted.** Core types exist, but adapters still define local props, and core itself has ambiguous unions (`| string`, duplicate aliases, two colour vocabularies).
3. **No quality gates in CI.** Coverage thresholds, e2e, a11y, mutation and per-package tests are not enforced, so regressions and stubs pass green.
4. **Breadth before depth.** New adapters were added before React reached parity.

---

## 8. Proposed remediation plan (for your approval)

> [!IMPORTANT]
> I recommend **freezing Astro/Svelte/Solid** (mark them `experimental` or remove them from the landing page and release config) until React and Vue meet the DoD. Otherwise the DoD multiplies across 5 packages before the foundation is solid.

### Phase 1 — Foundation and honesty (blocks everything)

- **P1.1** Fix the landing claims: remove "Ready" or "5 adapters" where false, remove "Simulating", and replace the hard-coded test metric.
- **P1.2** Decide the adapter strategy: freeze (recommended) or fully build.
- **P1.3** Clean up the core contract:
  - pick **one** colour vocabulary (`severity: primary|secondary|success|info|warn|danger|contrast`) and drop `variant` aliases;
  - remove `| string` widenings, duplicate size aliases, and the `subTitle`/`subtitle` duplication;
  - type `token` as `IconToken`.
- **P1.4** Add the CI gates: `test:coverage` with thresholds per package, `typecheck` with real `svelte-check`/`astro check` (if adapters are kept), `oxlint`, and `oxfmt`.

### Phase 2 — One design system

- **P2.1** Move the theme tokens (light and dark) into `@rivet-kit/core/theme.css`, and delete the duplicate copies.
- **P2.2** Split `style.css` into one CSS file per component in core. Every class any adapter emits must exist; add a script test that fails CI on unknown `hf-*` classes.
- **P2.3** Remove **all Tailwind utilities** from React (and Astro) components and replace them with tokenised component CSS.
- **P2.4** Replace hard-coded colours in Vue scoped styles with tokens, and verify dark and light contrast (WCAG AA).
- **P2.5** Move glyph data to core (`icons/glyphs/*`); HfIcon in each adapter becomes a ~40-LOC generic renderer that honours `stroke` and `strokeWidth`.

### Phase 3 — Functional parity and accessibility

- **P3.1** Make all Vue components consume core props (36 files).
- **P3.2** React parity with Vue: one component per file, add the missing pieces, remove the 6 `any`.
- **P3.3** Dialog/Drawer: portal, focus trap, Escape, scroll lock, focus return.
- **P3.4** Toast: timer cleanup, pause on hover, position and stack.
- **P3.5** Keyboard support for Menu, Tabs, Accordion, Rating, Slider, MultiSelect (WAI-ARIA APG patterns).
- **P3.6** Split the boss files listed in §3.

### Phase 4 — Tests to the DoD

- **P4.1** React unit tests to 100% stmt/branch/func/line (Testing Library plus user-event).
- **P4.2** Vue: close the remaining 6% stmt and 17% branch, and fix the `inject()` warnings.
- **P4.3** Core: contract type tests (`expectTypeOf`) plus theme token tests.
- **P4.4** Shared parity test suite: run the same spec against React and Vue (and any kept adapters) and compare DOM and ARIA output.
- **P4.5** Playwright e2e plus axe a11y on a per-component **demo/test harness app** for React and Vue (the landing page is not a test harness).
- **P4.6** Visual regression (Playwright screenshots, light and dark).
- **P4.7** Stryker mutation testing per package, with a CI threshold (≥ 90% mutation score is a realistic "100%" target; true 100% usually needs pragmatic exclusions).

### Phase 5 — Documentation

- **P5.1** JSDoc on every core prop (with description, default and example). Adapters inherit it through the types.
- **P5.2** A README per package (install, CSS import, example, API link).
- **P5.3** A docs site: one page per component with live React and Vue examples. It can reuse the P4.5 harness.
- **P5.4** Rebuild the landing page on the fixed components, split into sections, with no utility patching.

### Phase 6 — Adapters (only if kept)

- **P6.1** Svelte 5 runes, built with `svelte-package`, checked with `svelte-check`, tested with vitest and @testing-library/svelte.
- **P6.2** Astro components plus `astro check`, and reuse React/Vue islands for interactive components.
- **P6.3** Solid build (tsup with the solid preset) and tests.
- **P6.4** Full catalog parity before they are listed as "Ready".

---

## 9. Decisions needed from you

1. **Adapters:** freeze Astro/Svelte/Solid as `experimental` (recommended), or build them to the full DoD now?
2. **Colour API:** standardise on `severity` only (breaking change for `variant`). Is that OK?
3. **Mutation target:** accept ≥ 90% mutation score with documented exclusions, or insist on 100%?
4. **Docs tooling:** a custom Vite docs app (lightweight, matches the repo), or Storybook (heavier, standard)?

---

## Appendix — commands used

```bash
find packages apps -name '*.{ts,tsx,vue,svelte,astro,css}' | xargs wc -l | sort -rn   # boss files
(cd packages/react && npx vitest run --coverage)                                       # 58.2/48.0/50.7/60.7
(cd packages/vue3  && npx vitest run --coverage)                                       # 93.7/83.1/89.9/93.8
grep -rnE ': any\b|as any|eslint-disable' packages/*/src                               # 7 hits
for c in $(grep -rhoE 'hf-[a-z0-9_-]+' packages/react/src/components); do grep -q ".$c" packages/react/src/style.css || echo $c; done
grep -L '/\*\*' packages/core/src/components/*.types.ts | wc -l                        # 52 without JSDoc
find . -name 'playwright.config*' -o -name 'stryker*'                                  # none
```
