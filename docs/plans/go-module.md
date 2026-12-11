# DoD Plan: `pkg/rivetkit` (Go Module)

**Audit Reference:** [`docs/audits/go-module.md`](../audits/go-module.md)

---

## Workstreams & Checklist

### 1. Critical Security Fix — Safe HTML Escaping (Functional)

- [ ] Wrap every dynamic text, label, title, value, placeholder, and aria-label argument with `html.EscapeString(...)` inside all `Render*` functions before casting to `template.HTML`.
- [ ] Add explicit XSS unit tests verifying `<script>alert(1)</script>` and attribute-breakout payloads (`" onclick="x`) are safely escaped across all renderers.

### 2. Decompose Boss-File & Complete All 48 Typed Renderers

- [ ] Split `pkg/rivetkit/components.go` (`501` LOC) into modular Go files:
  - `doc.go` (package-level GoDoc comment `// Package rivetkit ...`)
  - `spec.go` (48 `ComponentSpec` entries, `GetComponentSpec`, `ComponentClasses`, `RenderComponent`)
  - `render_primitives.go`, `render_forms.go`, `render_feedback.go`, `render_navigation.go`, `render_data_layout.go`
- [ ] Implement typed Go structs + semantic ARIA HTML renderers for the remaining **33 of 48** components (including range `Slider`, sortable `DataTable` with `aria-sort` + `<button>`, `Dialog`, `Drawer`, `Tabs`, `Accordion`, `MultiSelect`, `AppNavbar`, `AppFooter`, etc.).
- [ ] Add `rivetkit.FuncMap() template.FuncMap` so Go `html/template` apps can call Rivet Kit components directly in `.tmpl` files.
- [ ] Use `strings.Builder` for larger composite renderers (`DataTable`, `AppNavbar`, `AppFooter`) to minimize allocations.

### 3. 100% Inline GoDoc & External Documentation

- [ ] Add GoDoc comments on every exported type, constant, variable, and function across all `.go` files (currently `0` in `components.go` and `tokens.go`), plus runnable `Example*` functions in `example_test.go` for `pkg.go.dev`.
- [ ] Update `pkg/rivetkit/README.md` with `go get`, `html/template` `FuncMap`, embedded CSS HTTP handler, and all component renderer examples.

### 4. 100% Test Coverage, Lint, Mutation & E2E

- [ ] Raise `go test -cover ./...` from **67.2%** (`cmd/sample` `0.0%`) to **100% of statements** (and add tests for `cmd/sample` or move sample logic into a testable `run()` helper).
- [ ] Enforce in `.github/workflows/ci.yml`:
  - `go vet ./...`
  - `go test -race -coverprofile=coverage.out ./...` with a coverage threshold check (`go tool cover -func=coverage.out`).
- [ ] Add Go mutation testing (`gremlins unleash`) in CI targeting `>= 90%` (goal `100%`).
- [ ] Add a Playwright E2E + Axe WCAG 2.1 AA test serving HTML rendered by `pkg/rivetkit` + embedded `StyleCSS` in light & dark themes.

### 5. Release Automation & Cleanroom Blackbox

- [ ] Wire `pkg/rivetkit` into `release-please-config.json` (`release-type: "go"`) so SemVer tags (`pkg/rivetkit/v0.x.y`) are automatically published for `proxy.golang.org`.
- [ ] Add a cleanroom external Go module consumer test in a temp directory (`go mod init`, `replace`/`go get`, `go test`, `go build`).

---

## Exit Verification Commands

```bash
cd pkg/rivetkit
go vet ./...
go test -race -cover ./...
go build ./...
```
