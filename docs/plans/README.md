# Rivet Kit — Master Definition-of-Done (DoD) Execution Plan

**Baseline:** Commit `d3a838c` (audited in [`docs/audits/README.md`](../audits/README.md))  
**Target:** Bring every package, crate, Go module, and app to 100% compliance with all 12 Definition-of-Done gates.

---

## Strict 12-Point Definition of Done

1. **100% functional** — all features work end-to-end with zero known bugs or security hazards.
2. **No design issues** — no >300-LOC boss-files, no SSR-unsafe mutable singletons, modular CSS.
3. **100% test coverage** — 100% Statements, Branches, Functions, and Lines enforced in CI.
4. **No gaps or stub code** — zero no-op handlers (`() => {}`), zero partial/generic-only wrappers.
5. **No placeholders** — zero unfinished placeholder code or unlinked features.
6. **100% documented correctly** — accurate `README.md`, API tables, SSR & testing guides per package.
7. **100% in-code documentation** — complete JSDoc/TSDoc/`///` rustdoc + doc-tests/GoDoc on every exported symbol.
8. **100% E2E tested** — real Chromium Playwright + Axe WCAG 2.1 AA + visual regression covering every component across every target.
9. **100% mutation tested** — Stryker (`>=90%` / `100%` critical logic), `cargo-mutants` (Rust), `gremlins` (Go) in CI.
10. **No code warnings** — zero linter, compiler, runtime test, `clippy`, or `go vet` warnings.
11. **No type-issues** — strict typechecking everywhere, zero `// @ts-nocheck` or `as any` escapes.
12. **Blackbox tested in cleanroom** — external temporary projects outside the monorepo installing packed `.tgz` tarballs / Cargo crate / Go module and running build + SSR + browser smoke tests.

---

## Recommended Execution Order (Cross-Package Phases)

Execute in dependency order so shared foundations unblock downstream adapters once:

| Phase                                              | Scope                                                                                                                                                                                                                          | Packages / Targets                                                                                     | Why First?                                                                                   |
| :------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- |
| **Phase 0: Release & Infra Unblock**               | `#37` npmjs publishing (`NPM_TOKEN` / OIDC), fix `deploy-pages.yml` (`48665847933`), add cleanroom external-project blackbox runner                                                                                            | Repo CI / Release / Pages                                                                              | Unblocks anonymous `npm install` (`#37`, `#46`) and cleanroom DoD gate #12 for all packages. |
| **Phase 1: Core Foundation**                       | Fix `*.test.d.ts` tarball leak, split `extended.css`, add core `createToastStore` + `themeManager`, 100% branch + mutation + inline docs                                                                                       | [`@rivet-kit/core`](./core.md)                                                                         | All 5 JS adapters + Rust + Go inherit contracts, CSS, and utils from core.                   |
| **Phase 2: Tier-1 Interactive Adapters**           | Decompose boss-files, fix `DataTable` `filterCallback`/`useMemo`, 100% coverage, 100% JSDoc, Stryker mutation, full 48-comp Playwright E2E                                                                                     | [`@rivet-kit/react`](./react.md), [`@rivet-kit/vue3`](./vue3.md)                                       | Primary production consumers; establishes full multi-framework E2E harness pattern.          |
| **Phase 3: Multi-Framework Test Harness**          | Split 1,875L `docRegistry.tsx`, add Vue 3 / Svelte 5 / SolidJS / Astro browser mounts + all 48 components                                                                                                                      | [`apps/test-harness`](./test-harness.md)                                                               | Unblocks DoD gate #8 (100% E2E) for every UI adapter.                                        |
| **Phase 4: Tier-2 JS Adapters**                    | Close parity gaps (`Menu`, `DataTable` filters, `Dialog`/`Drawer` portals), enable V8 coverage gates -> 100%, fix Svelte `Math.random()` SSR IDs, add Astro progressive enhancement / island docs                              | [`@rivet-kit/svelte`](./svelte.md), [`@rivet-kit/solid`](./solid.md), [`@rivet-kit/astro`](./astro.md) | Brings all 5 JS/TS frameworks to identical DoD bar.                                          |
| **Phase 5: Native Ecosystems (Security + Parity)** | **Critical XSS HTML escaping** in Rust & Go, split `components.rs`/`components.go`, implement remaining 33/48 typed renderers, 100% rustdoc/GoDoc, coverage + `cargo-mutants`/`gremlins`, `crates.io` & Go module release tags | [`crates/rivet-kit`](./rust-crate.md), [`pkg/rivetkit`](./go-module.md)                                | Eliminates XSS hazard and closes 33-component typed parity gap.                              |
| **Phase 6: Public Landing Site**                   | Remove all 9 `// @ts-nocheck`, split `data/components.ts` & `PlaygroundSection.tsx`, load from `rivet-kit-manifest.json`, fix chip no-op, add Playwright E2E/Axe, verify live Pages deploy                                     | [`apps/landing`](./landing.md)                                                                         | Ensures public showcase meets the same engineering standard as the library.                  |

---

## Per-Package Plan Index

1. [`core.md`](./core.md) — `@rivet-kit/core`
2. [`react.md`](./react.md) — `@rivet-kit/react`
3. [`vue3.md`](./vue3.md) — `@rivet-kit/vue3`
4. [`svelte.md`](./svelte.md) — `@rivet-kit/svelte`
5. [`astro.md`](./astro.md) — `@rivet-kit/astro`
6. [`solid.md`](./solid.md) — `@rivet-kit/solid`
7. [`rust-crate.md`](./rust-crate.md) — `crates/rivet-kit`
8. [`go-module.md`](./go-module.md) — `pkg/rivetkit`
9. [`landing.md`](./landing.md) — `apps/landing`
10. [`test-harness.md`](./test-harness.md) — `apps/test-harness`
