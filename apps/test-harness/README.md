# `@rivet-kit/test-harness`

Internal Playwright E2E, Axe WCAG 2.1 AA accessibility, and visual-regression test harness for Rivet Kit.

## Fixture Routes

- `/` — Default `ButtonsFixture` (with top navigation for `Buttons`, `Forms`, `Overlays`, `Complex`, and `Docs & Playground`)
- `/?fixture=data-controls` — `DataControlsFixture` (1-row `DataTable` with portalled filter popover + 10-option `MultiSelect`, `MultiSelect` inside `overflow: hidden` card, range `Slider` with rail/fill, and keyboard-sortable `DataTable`)

## Commands

```bash
npm run dev --workspace=@rivet-kit/test-harness
npm run test:a11y
npm run test:e2e
npm run test:visual:update
```
