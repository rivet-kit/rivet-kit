# Package Audit: `pkg/rivetkit` (Go Module `github.com/rivet-kit/rivet-kit/pkg/rivetkit`)

**Path:** `pkg/rivetkit`  
**Role:** Official Go module providing typed design tokens, `embed.FS`-bundled CSS (`StyleCSS`, `ThemeCSS`), 48 SVG icon helpers, 48 `ComponentSpec` BEM descriptors, and `html/template.HTML` component renderers.

---

## 1. Inline Code Documentation

- **Measured:** Only **2 of 5** Go source files have GoDoc comments (`icons.go`: 3, `assets.go`: 1).
- **Missing:**
  - `components.go` (**501 LOC**) has **0** GoDoc comments on exported types, variables, and functions (`ComponentSpec`, `Components`, `ButtonProps`, `RenderButton`, `RenderComponent`, etc.).
  - `tokens.go` and `cmd/sample/main.go` have **0** GoDoc comments.
  - Package-level doc comment (`// Package rivetkit ...`) is missing, so `pkg.go.dev` documentation would render without an overview.

## 2. Gaps in Code Implementation

- **Security Gap — Unescaped `template.HTML` Interpolation (XSS Hazard):** Renderers (`RenderButton`, `RenderBadge`, `RenderCard`, `RenderInputText`, `RenderComponent`, etc.) build HTML via `fmt.Sprintf(...)` and cast directly to `template.HTML(...)` **without `html.EscapeString(...)`**. Casting to `template.HTML` explicitly disables Go's `html/template` auto-escaping — any user-controlled label/title/placeholder causes XSS!
- **Only 15 of 48 Components Have Typed Renderers:** Same gap as Rust — 15 typed renderers (`Button`, `Badge`, `Card`, `Tag`, `Chip`, `Avatar`, `Divider`, `Skeleton`, `ProgressBar`, `ProgressSpinner`, `Message`, `InlineMessage`, `InputText`, `StatsCard`, `Panel`) and 33 components covered only by bare generic `RenderComponent(name, content, extraClasses)`.
- **No Release Versioning Integration:** `pkg/rivetkit` is not tagged (`pkg/rivetkit/v0.x.y`) by `release-please-config.json` for Go module proxy (`proxy.golang.org`) consumption.

## 3. Missing Tests

- **Measured Coverage (`go test -cover ./...`):**
  - `github.com/rivet-kit/rivet-kit/pkg/rivetkit`: **67.2% of statements** (7 tests).
  - `github.com/rivet-kit/rivet-kit/pkg/rivetkit/cmd/sample`: **0.0% of statements** (no test files).
- **Missing:**
  - ~32.8% of statements in `pkg/rivetkit` are uncovered (error/fallback branches, icon missing-name fallback, disabled/invalid/severity permutations across typed renderers).
  - No `go test -race` or coverage threshold gate in CI.
  - No XSS / HTML-escaping tests.

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `components.go` — **501 lines (14.1 KB)**: Combines all 48 `ComponentSpec` entries, lookup helpers, generic renderer, and 15 typed renderers in one file. Should be split into `spec.go`, `render_primitives.go`, `render_forms.go`, `render_feedback.go`.
- `icons.go` — **332 lines (15.2 KB)**: Acceptable as generated SVG path catalog.

## 5. Stub or Placeholder Code

- `RenderComponent()` is a minimal generic wrapper for the 33 components lacking typed renderers.

## 6. TODOs / Outstanding Implementation

- **0** `TODO` / `FIXME` comments in `pkg/rivetkit`.
- **Outstanding:** Escape all dynamic text/attribute values with `html.EscapeString`; add GoDoc comments on all exported symbols; raise `go test -cover` from 67.2% to >=95% (and enforce in CI); run `go vet ./...` in CI; add typed renderers for the remaining 33 components; wire `pkg/rivetkit/v*` tags into `release-please`.

## 7. Missing Features

- Safe HTML escaping (`html.EscapeString`) in all `Render*` functions.
- Typed prop structs and semantic ARIA HTML renderers for the remaining 33 components.
- `template.FuncMap` helper (`rivetkit.FuncMap()`) for ergonomic use inside Go `html/template` files.

## 8. Unlinked Features

- `cmd/sample/main.go` has 0 tests and is not verified by `go build ./...` / CI smoke check.
- `pkg/rivetkit` is not version-managed in `release-please-config.json`.

## 9. E2E Untested Features

- **0 browser E2E tests** serve Go-rendered Rivet Kit HTML + embedded `StyleCSS` to Chromium to verify computed styles, dark mode, or Axe accessibility.

## 10. Performance

- `go test` executes in `0.32s`; `//go:embed` embeds CSS at compile time with zero runtime I/O.
- `fmt.Sprintf` concatenation per call is fast for small components; `strings.Builder` could reduce allocations for larger composite templates (`DataTable`, `AppNavbar`, `AppFooter`).

---

## Definition of Done Scorecard

| DoD Criterion                | Status      | Notes                                                                                                 |
| :--------------------------- | :---------- | :---------------------------------------------------------------------------------------------------- |
| 100% functional              | **No**      | Missing `html.EscapeString` (XSS vulnerability); only 15/48 typed renderers.                          |
| No design issues             | **No**      | `components.go` (501 LOC) monolith; unsafe `template.HTML` casts; no `release-please` Go module tags. |
| 100% test coverage           | **No**      | **67.2% statements** (`cmd/sample` 0.0%); no CI coverage threshold.                                   |
| No gaps or stub code         | **No**      | 33/48 components only have bare generic wrappers.                                                     |
| No placeholders              | **Pass**    | No placeholders found.                                                                                |
| 100% documented correctly    | **No**      | `README.md` does not document the 15 typed renderers or `Components` catalog.                         |
| 100% in-code documentation   | **No**      | 0 GoDoc comments in `components.go` (501L) and `tokens.go`; no package doc comment.                   |
| 100% E2E tested              | **No**      | **0%** browser E2E tests against Go-rendered HTML.                                                    |
| 100% mutation tested         | **No**      | **0%** (`go-mutesting` / `gremlins` not configured).                                                  |
| No code warnings             | **Partial** | `go test` passes, but `go vet ./...` / `golangci-lint` are not enforced in CI.                        |
| No type-issues               | **Pass**    | Compiles cleanly with Go toolchain.                                                                   |
| Blackbox tested in cleanroom | **No**      | No external `go get` cleanroom module consumer test.                                                  |

## Honest Conclusion

`pkg/rivetkit` has working embedded CSS, tokens, and 48 icon/component specs, but it **fails strict DoD** due to **67.2% statement coverage**, **unescaped `template.HTML` XSS risk**, **0 GoDoc comments in `components.go`**, **only 15/48 typed renderers**, **0% E2E/mutation testing**, and missing Go module release tagging.
