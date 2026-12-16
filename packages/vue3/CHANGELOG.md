# Changelog

## [0.6.0](https://github.com/rivet-kit/rivet-kit/compare/vue3-v0.5.0...vue3-v0.6.0) (2026-12-16)


### Features

* add Vue 3 real-browser E2E & mutation gate, Svelte/Solid portals & coverage, 100% landing/Go sample coverage, and boss-file splits ([1870bf5](https://github.com/rivet-kit/rivet-kit/commit/1870bf5fbe3114539b022865ec4a8057dafb0c19))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @rivet-kit/core bumped from ^0.4.0 to ^0.5.0

## [0.5.0](https://github.com/rivet-kit/rivet-kit/compare/vue3-v0.4.1...vue3-v0.5.0) (2026-12-11)


### Features

* implement DoD plans across React, Vue 3, Rust, Go, Landing, E2E/A11y, and Cleanroom Blackbox ([805ba2f](https://github.com/rivet-kit/rivet-kit/commit/805ba2f12b57ebb856fe7cb121e02a0ca4a78144))
* resolve P0/P1 DoD gaps across core, adapters, Rust/Go, landing, and cleanroom blackbox ([7219638](https://github.com/rivet-kit/rivet-kit/commit/721963846ff1f1ccf04e9888890b474a0a9ecd0d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @rivet-kit/core bumped from ^0.3.1 to ^0.4.0

## [0.4.1](https://github.com/rivet-kit/rivet-kit/compare/vue3-v0.4.0...vue3-v0.4.1) (2026-12-10)


### Bug Fixes

* **kit:** resolve DataTable, MultiSelect, Slider, and packaging blockers ([cadc6a8](https://github.com/rivet-kit/rivet-kit/commit/cadc6a8a0a477982dbcfd01094807105ef9064f4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @rivet-kit/core bumped from ^0.3.0 to ^0.3.1

## [0.4.0](https://github.com/rivet-kit/rivet-kit/compare/vue3-v0.3.0...vue3-v0.4.0) (2026-11-23)


### Features

* add component CSS styling modules and core theme architecture to packages/core ([f1aa6d0](https://github.com/rivet-kit/rivet-kit/commit/f1aa6d055e680e0ee5f804a05b89c2b1e715bed1))
* add component implementations, visual regression tests, and parity tests across packages ([1c87137](https://github.com/rivet-kit/rivet-kit/commit/1c87137e1ffd82180fe6a806bf596afcafe9756a))
* add new components, composables, and tests for React and Vue3 packages along with landing page sections ([ac61d2d](https://github.com/rivet-kit/rivet-kit/commit/ac61d2dea37f447038d0f50841b8d15b96aed299))
* complete v1.0.0 release readiness across adapters, blackbox e2e, mutation testing, rust and go ecosystem (M1-M6) ([e343834](https://github.com/rivet-kit/rivet-kit/commit/e343834d04b11910d5613faa340b6c9988432d70))


### Bug Fixes

* **ci:** exclude .github workflows from oxfmt and guard release changelog formatting ([13d00d1](https://github.com/rivet-kit/rivet-kit/commit/13d00d133ebb1e341fd32425da29fa0bff55b526))
* improve menu keyboard navigation robustness and use CSS variables for badge borders ([ad1aa91](https://github.com/rivet-kit/rivet-kit/commit/ad1aa91d187e05358f773a0b867e53fbd2c22346))
* **release:** self-contained CSS tokens, 6-package release config, SSR/CJS parity & CI stabilization ([eb977ab](https://github.com/rivet-kit/rivet-kit/commit/eb977abe0abb159f18c34066edc87f332b3ce13e))

## [0.3.0](https://github.com/rivet-kit/rivet-kit/compare/vue3-v0.2.0...vue3-v0.3.0) (2026-10-14)

### Features

- add extensible icon system and scaffold astro, svelte, and solid packages ([6eca08c](https://github.com/rivet-kit/rivet-kit/commit/6eca08c0912512e07b856a2b1080edcc32dc55f1))
- consolidate universal typespec in core and build interactive landing showcase ([cbc975f](https://github.com/rivet-kit/rivet-kit/commit/cbc975fbcc2c922c46bfab0eb233154ef07a62cc))
- **core:** establish universal type specification package and integrate into vue3 and react ([53f6ac0](https://github.com/rivet-kit/rivet-kit/commit/53f6ac0fe44e116940eac98046a37870510ff33d))
- **landing:** add dynamic framework package switcher and overhaul component styling ([1782038](https://github.com/rivet-kit/rivet-kit/commit/17820380f708152dd5cd5653a7d4888bcf3fcd30))

## [0.2.0](https://github.com/rivet-kit/rivet-kit/compare/vue3-v0.1.0...vue3-v0.2.0) (2026-10-14)

### Features

- add vue3 component library with core UI primitives and tests ([7e39187](https://github.com/rivet-kit/rivet-kit/commit/7e3918722a920bc2220c41c72026ac0566573527))
- configure CI, release workflows, and Release Please setup for packages ([2b3c5b5](https://github.com/rivet-kit/rivet-kit/commit/2b3c5b561b19fd895c6b5081a8ba01955bfd5be7))
- **core:** establish rivet-kit monorepo with @rivet-kit/vue3 and primitives ([ccad829](https://github.com/rivet-kit/rivet-kit/commit/ccad8290893b4918c8e8dbee7b6d6bfb19680f53))
- **react:** implement full component library matching vue3 primitives, icons, theme, and test suite ([8fff4ec](https://github.com/rivet-kit/rivet-kit/commit/8fff4ec7a03dcc18b4d97cb7503de7a9f6df7f4b))
- upgrade all dependencies to latest and remove all herbful references ([cfc919a](https://github.com/rivet-kit/rivet-kit/commit/cfc919a2f202fe8dc8d72781a9d3e31a82f393cb))

### Bug Fixes

- **release:** support private repo package publishing ([13c153f](https://github.com/rivet-kit/rivet-kit/commit/13c153f606dbb6aed73f941396b515b13e357000))
- update typescript version, fix type casting in Select component, and set static asset file name in vite config ([d1ac83c](https://github.com/rivet-kit/rivet-kit/commit/d1ac83c89232b8ed52188db14df7292cb8b36981))
- **vue3:** support typescript 7 in vue-tsc with @typescript/typescript6 compatibility bridge ([66dce79](https://github.com/rivet-kit/rivet-kit/commit/66dce791eaab0e8ae3e3da1a396d53e39b9c3c9a))
