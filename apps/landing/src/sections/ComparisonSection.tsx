import React from "react";
import {
  Tag,
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from "@rivet-kit/react";

/**
 * Feature comparison matrix and architectural FAQ accordion comparing Rivet Kit against alternative UI libraries.
 */
export const ComparisonSection: React.FC = () => {
  return (
    <section id="comparison" className="container py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Why Rivet Kit Outperforms the Alternatives</h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
          See how Rivet Kit solves the critical architectural traps that hold back Ark UI, Radix
          Themes, Tailwind Catalyst, Headless UI, and Shadcn.
        </p>
      </div>

      <div className="overflow-x-auto mb-12">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature / Dimension</th>
              <th>Rivet Kit ⚡</th>
              <th>Ark UI / Zag.js</th>
              <th>Radix Themes</th>
              <th>Tailwind Catalyst</th>
              <th>Headless UI</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Multi-Framework Reach</strong>
              </td>
              <td>
                <Tag value="React + Vue + Svelte + Astro + Solid" severity="success" rounded />
              </td>
              <td>React, Vue, Solid</td>
              <td>
                <Tag value="React Only" severity="danger" rounded />
              </td>
              <td>
                <Tag value="React Only" severity="danger" rounded />
              </td>
              <td>Divergent React/Vue</td>
            </tr>
            <tr>
              <td>
                <strong>Rust & Go Ecosystem</strong>
              </td>
              <td>
                <Tag value="Official Rust Crate & Go Module" severity="success" rounded />
              </td>
              <td>None</td>
              <td>None</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>
                <strong>Visual Styling & Tokens</strong>
              </td>
              <td>
                <Tag value="Self-Contained HSL Tokens" severity="success" rounded />
              </td>
              <td>None (100% Unstyled)</td>
              <td>Fixed Radix CSS</td>
              <td>Tailwind Classes</td>
              <td>None (100% Unstyled)</td>
            </tr>
            <tr>
              <td>
                <strong>Zero Tailwind Dependency</strong>
              </td>
              <td>
                <Tag value="Pure CSS (81 KB raw / 11 KB gz)" severity="success" rounded />
              </td>
              <td>N/A (Unstyled)</td>
              <td>No Tailwind Needed</td>
              <td>
                <Tag value="Tailwind Locked" severity="warn" rounded />
              </td>
              <td>
                <Tag value="Tailwind Locked" severity="warn" rounded />
              </td>
            </tr>
            <tr>
              <td>
                <strong>Enterprise Layout Primitives</strong>
              </td>
              <td>
                <Tag value="Navbar + Footer + Grid + Overlays" severity="success" rounded />
              </td>
              <td>None (Atomic only)</td>
              <td>None (Atomic only)</td>
              <td>Basic templates</td>
              <td>None</td>
            </tr>
            <tr>
              <td>
                <strong>Catalog Breadth</strong>
              </td>
              <td>
                <strong>48 Full Primitives</strong>
              </td>
              <td>~25 Primitives</td>
              <td>~30 Components</td>
              <td>~15 Components</td>
              <td>~10 Components</td>
            </tr>
            <tr>
              <td>
                <strong>Icon Registry & Extensibility</strong>
              </td>
              <td>
                <Tag value="48 Builtin SVG + Extensible" severity="success" rounded />
              </td>
              <td>None</td>
              <td>Fixed glyphs</td>
              <td>Unbundled Icons</td>
              <td>None</td>
            </tr>
            <tr>
              <td>
                <strong>Mutation Testing Rigor</strong>
              </td>
              <td>
                <strong>92.13% Stryker Score</strong>
              </td>
              <td>Unreported</td>
              <td>Unreported</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>
                <strong>Distribution & Updates</strong>
              </td>
              <td>
                <strong>Versioned SemVer Packages</strong>
              </td>
              <td>npm package</td>
              <td>npm package</td>
              <td>Manual Copy-Paste</td>
              <td>npm package</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Deep Dive Accordion */}
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold mb-2">Why Not The Common Alternatives?</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Detailed architectural breakdown comparing state management, framework boundaries, and
            maintenance cost.
          </p>
        </div>
        <Accordion value="0">
          <AccordionPanel value="0">
            <AccordionHeader>Why not just use Ark UI / Zag.js?</AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Ark UI is strictly headless: you receive zero visual styles. You still need to spend
                hundreds of engineering hours designing border radiuses, dark-mode palettes, active
                states, and full layout components (Navbars, Footers, DataTables). Furthermore,
                Zag.js runs heavy XState state machine graphs for even simple toggles. Rivet Kit
                gives you complete, accessible behavior and a turn-key design system with zero state
                machine bloat.
              </p>
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="1">
            <AccordionHeader>Why not just use Radix Themes or Shadcn?</AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Radix and Shadcn are hard-locked to React and Tailwind. If your organization
                operates a Vue 3 dashboard, an Astro marketing site, a Svelte frontend, or a
                high-performance Rust/Go backend, they cannot be shared. Shadcn is also a copy-paste
                model where every component forks your codebase. Rivet Kit provides one unified
                specification package (`@rivet-kit/core`), published packages, and strict SemVer.
              </p>
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="2">
            <AccordionHeader>What makes the Rust and Go ecosystem packages unique?</AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                For developers building desktop apps (via Tauri or Wails) or server-rendered HTML
                (using Go Templ, HTMX, or Rust Leptos), `crates/rivet-kit` and `pkg/rivetkit` embed
                the exact same design tokens, 48 SVG glyphs, and universal HTML markup contracts.
                Your backend-rendered templates match your frontend client components down to the
                exact CSS custom properties and dual BEM classes.
              </p>
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="3">
            <AccordionHeader>
              Why did Rivet Kit eliminate Tailwind as a consumer dependency?
            </AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Many modern component libraries force consumer applications to install Tailwind,
                PostCSS, and specific compiler plugins, creating build pipeline lock-in and class
                purging issues. Rivet Kit compiles all 779 classes into a self-contained, highly
                optimized 81 KB CSS bundle (11 KB gzip). Consumers simply import `style.css` and get
                full responsiveness, themes, and animations with zero build tooling overhead.
              </p>
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="4">
            <AccordionHeader>How is 92.13% mutation score achieved?</AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                We execute Stryker mutation testing against all core overlay managers, ref-counted
                scroll locks, focus traps, and state transition logic. Mutant branches that alter
                conditions, reverse booleans, or skip cleanup routines are caught and killed by our
                vitest suite, guaranteeing true resilience beyond superficial line coverage metrics.
              </p>
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      </div>
    </section>
  );
};
