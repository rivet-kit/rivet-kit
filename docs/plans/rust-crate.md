# DoD Plan: `crates/rivet-kit` (Rust Crate)

**Audit Reference:** [`docs/audits/rust-crate.md`](../audits/rust-crate.md)

---

## Workstreams & Checklist

### 1. Critical Security Fix — HTML Escaping (Functional)

- [ ] Add an `escape_html(input: &str) -> String` helper (escaping `&`, `<`, `>`, `"`, `'`) in `crates/rivet-kit/src/escape.rs`.
- [ ] Apply `escape_html` to every interpolated text, attribute, placeholder, title, label, and aria-label across all `render_*` functions (and keep raw-HTML opt-in explicitly named `render_*_raw` or typed `RawHtml(&str)`).
- [ ] Add XSS unit tests verifying `<script>alert(1)</script>` and `" onmouseover="x"` payloads are safely escaped in every renderer.

### 2. Decompose Boss-File & Complete All 48 Typed Renderers

- [ ] Split `crates/rivet-kit/src/components.rs` (`636` LOC) into clean submodules:
  - `src/components/mod.rs`
  - `src/components/spec.rs` (48 `ComponentSpec` catalog + `get_component_spec`, `component_classes`)
  - `src/components/primitives.rs` (`Button`, `Badge`, `Card`, `Tag`, `Chip`, `Avatar`, `Divider`, `Image`, `PremiumBadge`, `HfIcon`)
  - `src/components/forms.rs` (`InputText`, `InputNumber`, `Password`, `Textarea`, `Checkbox`, `RadioButton`, `ToggleSwitch`, `Select`, `MultiSelect`, `Slider`, `Rating`, `Knob`, `FloatLabel`)
  - `src/components/feedback.rs` (`Message`, `InlineMessage`, `Toast`, `ProgressBar`, `ProgressSpinner`, `Skeleton`)
  - `src/components/navigation.rs` (`AppNavbar`, `AppFooter`, `Breadcrumb`, `Menu`, `Paginator`, `Steps`, `Tabs`, `Toolbar`)
  - `src/components/data_layout.rs` (`Accordion`, `Carousel`, `Column`, `DataTable`, `DataView`, `Dialog`, `Drawer`, `Fieldset`, `Panel`, `StatsCard`, `Timeline`)
- [ ] Implement typed prop structs and semantic ARIA HTML renderers for the remaining **33 of 48** components (including range `Slider` with `--hf-slider-lo`/`--hf-slider-hi`, sortable `DataTable` with `aria-sort` + `<button>`, accessible `Dialog`/`Drawer`/`Tabs`/`Accordion`).
- [ ] Add streaming `fmt::Write` writer variants (`write_button(&mut impl fmt::Write, ...)`) for zero-extra-allocation SSR performance.

### 3. 100% Inline Rustdoc & External Documentation

- [ ] Add crate-level `//!` docs with runnable doc-tests in `src/lib.rs`.
- [ ] Add `///` rustdoc comments and doc-tests on every public struct, enum, constant, and function in `src/components/*`, `src/tokens.rs`, `src/icons.rs`, and `src/css.rs` (enforce `#![deny(missing_docs)]` in `src/lib.rs`!).
- [ ] Update `crates/rivet-kit/README.md` with full API examples for all categories and `axum`/`actix-web`/`askama` integration snippets.

### 4. 100% Test Coverage, Lint, Mutation & E2E

- [ ] Add `cargo clippy --all-targets --all-features -- -D warnings` and `cargo fmt --check` to `.github/workflows/ci.yml`.
- [ ] Add `cargo llvm-cov --fail-under-lines 100` (progressively `90` -> `100`) to CI and test every prop permutation + XSS case + doc-test across all 48 components.
- [ ] Add `cargo-mutants` mutation testing gate in CI for `crates/rivet-kit/src/`.
- [ ] Add a Playwright E2E + Axe WCAG 2.1 AA test serving a static HTML page rendered by `crates/rivet-kit` + embedded `STYLE_CSS` in light & dark themes.

### 5. Release Automation & Cleanroom Blackbox

- [ ] Wire `crates/rivet-kit` into `release-please-config.json` (`release-type: "rust"`) and add `cargo publish` workflow for `crates.io`.
- [ ] Add a cleanroom external Cargo binary project test that depends on `rivet-kit` (via `cargo package` / local path), builds in release mode, and verifies rendered HTML output.

---

## Exit Verification Commands

```bash
cd crates/rivet-kit
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test --all-targets
cargo test --doc
```
