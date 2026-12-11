# Package Audit: `crates/rivet-kit` (Rust Crate `v0.1.0`)

**Path:** `crates/rivet-kit`  
**Role:** Official Rust crate providing typed design tokens, embedded self-contained CSS (`STYLE_CSS`, `THEME_CSS`), 48 SVG icon renderers, 48 `ComponentSpec` BEM descriptors, and SSR HTML string helpers.

---

## 1. Inline Code Documentation

- **Measured:** **3 of 5** Rust source files have `///` doc-comments (`icons.rs`: 3, `css.rs`: 3, `tokens.rs`: 1).
- **Missing:**
  - `src/components.rs` (**636 LOC**) has **0** `///` rustdoc comments on any public struct, enum, constant, or renderer function (`ComponentSpec`, `COMPONENTS`, `ButtonProps`, `render_button`, `render_component`, etc.).
  - `src/lib.rs` has **0** crate-level `//!` docs or doc-tests (`cargo test` reports `Doc-tests rivet_kit: running 0 tests`).

## 2. Gaps in Code Implementation

- **Security Gap — Unescaped HTML Interpolation (XSS Hazard):** Helper functions (`render_button`, `render_badge`, `render_card`, `render_input_text`, `render_component`, etc.) interpolate `&str` inputs directly into `format!(...)` HTML strings (e.g. `placeholder`, `label`, `title`, `value`) without HTML-escaping `<`, `>`, `&`, `"`, `'`. Passing untrusted user input creates an XSS vulnerability.
- **Only 15 of 48 Components Have Typed Renderers:** `Button`, `Badge`, `Card`, `Tag`, `Chip`, `Avatar`, `Divider`, `Skeleton`, `ProgressBar`, `ProgressSpinner`, `Message`, `InlineMessage`, `InputText`, `StatsCard`, and `Panel` have typed renderers. The remaining **33 components** only have generic `render_component("Name", content, extra_classes)` which wraps content in a bare tag (`<div>`/`<section>`) with BEM classes rather than semantic ARIA/HTML structures (e.g. `<table>`, `<dialog>`, `<nav>`, `<select>`, `<input type="range">`).
- **Not Published to crates.io:** Crate exists only in-repo (`v0.1.0`); no automated `cargo publish` release workflow exists.

## 3. Missing Tests

- **Current:** Only **8 unit tests** total (`test_render_badge`, `test_render_button`, `test_render_card`, `test_render_extended_primitives`, `test_tokens`, `test_icons`, `test_all_48_component_specs`, `test_embedded_css`) and **0 doc-tests**.
- **Missing:**
  - No code coverage measurement or threshold (`cargo llvm-cov` / `cargo tarpaulin` not configured in CI).
  - No XSS / HTML-escaping tests.
  - No tests exercising all prop combinations (`disabled`, `loading`, `invalid`, `severity`, `variant`, `size`, `icon`) across the 15 typed renderers.

## 4. Boss-Files (Large / Hard-to-Maintain Files)

- `src/components.rs` — **636 lines (21.5 KB)**: Combines the 48-component spec catalog table, 15 typed prop structs + renderers, generic renderer, and unit tests in a single file. Should be split into `components/spec.rs`, `components/primitives.rs`, `components/forms.rs`, `components/feedback.rs`.

## 5. Stub or Placeholder Code

- `render_component()` serves as a minimal generic wrapper for the 33 components that do not yet have typed prop structs or semantic HTML renderers.

## 6. TODOs / Outstanding Implementation

- **0** `todo!()` / `unimplemented!()` / `TODO` markers.
- **Outstanding:** Add strict HTML attribute/content escaping across all renderers; add `///` rustdoc + executable doc-tests; implement typed renderers for the remaining 33 components; add `cargo clippy -- -D warnings` and `cargo llvm-cov` to CI; configure `crates.io` publishing.

## 7. Missing Features

- HTML-escaping utility for safe SSR output.
- Typed prop structs and semantic ARIA HTML renderers for the remaining 33 of 48 components.
- Optional framework integrations (`askama`, `maud`, `leptos`, `axum`/`actix-web` response helpers).

## 8. Unlinked Features

- `crates/rivet-kit/assets/style.css` and `theme.css` are auto-synced by `packages/core/scripts/build-css.mjs`, but `crates/rivet-kit` is not version-bumped by `release-please-config.json`.

## 9. E2E Untested Features

- **0 browser E2E tests** render HTML served by `crates/rivet-kit` in Chromium with its embedded `STYLE_CSS` to verify computed styles, dark mode, or Axe accessibility.

## 10. Performance

- Compile & unit test execution is very fast (`0.59s` build, `0.00s` test run).
- `include_str!` embeds `STYLE_CSS` (`95.4 KB`) and `THEME_CSS` statically with zero runtime disk I/O.
- `render_*` functions allocate `String` per call (no `fmt::Write` / streaming writer API yet for high-throughput SSR).

---

## Definition of Done Scorecard

| DoD Criterion                | Status      | Notes                                                                                      |
| :--------------------------- | :---------- | :----------------------------------------------------------------------------------------- |
| 100% functional              | **No**      | Only 15/48 typed renderers; missing HTML escaping (XSS risk).                              |
| No design issues             | **No**      | `src/components.rs` (636 LOC) monolith; no HTML escaping; not wired into `release-please`. |
| 100% test coverage           | **No**      | Unmeasured (only 8 tests, 0 doc-tests, no coverage tool in CI).                            |
| No gaps or stub code         | **No**      | 33/48 components only have bare generic wrappers.                                          |
| No placeholders              | **Pass**    | No `todo!()` / `unimplemented!()`.                                                         |
| 100% documented correctly    | **No**      | `README.md` doesn't cover the 15 typed renderers or `ComponentSpec` catalog.               |
| 100% in-code documentation   | **No**      | 0 `///` docs in `components.rs` (636L) and `lib.rs`; 0 doc-tests.                          |
| 100% E2E tested              | **No**      | **0%** browser E2E tests against Rust-rendered HTML.                                       |
| 100% mutation tested         | **No**      | **0%** (`cargo-mutants` not configured).                                                   |
| No code warnings             | **Partial** | `cargo test` builds cleanly, but `cargo clippy -- -D warnings` is not enforced in CI.      |
| No type-issues               | **Pass**    | Strongly typed Rust compiles with 0 errors.                                                |
| Blackbox tested in cleanroom | **No**      | No external Cargo consumer crate test; not published to `crates.io`.                       |

## Honest Conclusion

`crates/rivet-kit` provides a clean foundation for tokens, embedded CSS, and 48 icons/BEM specs, but it is **not production-ready for strict DoD**: it has an **HTML-escaping XSS gap**, only 15/48 typed renderers, 0 rustdoc comments in `components.rs`, unmeasured coverage, 0% mutation/E2E testing, and no `crates.io` release automation.
