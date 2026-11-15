// @ts-nocheck
import React from "react";
import {
  Tag,
  Accordion,
  AccordionPanel,
  AccordionHeader,
  AccordionContent,
} from "@rivet-kit/react";

export const ComparisonSection: React.FC = () => {
  return (
    <section id="comparison" className="container py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Why Rivet Kit Outperforms the Alternatives</h2>
        <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
          See how Rivet Kit solves the critical pain points that hold back Ark UI, Radix Themes,
          Catalyst, and Headless UI.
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
                <strong>Multi-Framework</strong>
              </td>
              <td>
                <Tag value="React + Vue + Astro" severity="success" rounded />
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
                <strong>Visual Styling</strong>
              </td>
              <td>
                <Tag value="Pre-styled HSL Theme" severity="success" rounded />
              </td>
              <td>None (100% Unstyled)</td>
              <td>Fixed Radix CSS</td>
              <td>Tailwind classes</td>
              <td>None (100% Unstyled)</td>
            </tr>
            <tr>
              <td>
                <strong>Enterprise Layouts</strong>
              </td>
              <td>
                <Tag value="Navbar + Footer + Grids" severity="success" rounded />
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
                <strong>45+ Components</strong>
              </td>
              <td>~25 Primitives</td>
              <td>~30 Components</td>
              <td>~15 Components</td>
              <td>~10 Components</td>
            </tr>
            <tr>
              <td>
                <strong>Icon Registry & Tokens</strong>
              </td>
              <td>
                <Tag value="Built-in Catalog" severity="success" rounded />
              </td>
              <td>None</td>
              <td>Fixed glyphs</td>
              <td>Unbundled Icons</td>
              <td>None</td>
            </tr>
            <tr>
              <td>
                <strong>Distribution</strong>
              </td>
              <td>
                <strong>Automated SemVer npm</strong>
              </td>
              <td>npm package</td>
              <td>npm package</td>
              <td>Copy-paste code dump</td>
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
            <AccordionHeader>Why not just use Radix Themes?</AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Radix Themes is hard-locked to React. If your organization operates a Vue 3
                dashboard, an Astro marketing site, or micro-frontends, Radix is completely unusable
                outside React. Rivet Kit provides one unified specification package
                (`@rivet-kit/core`) ensuring your entire tech stack shares the exact same UI
                contracts.
              </p>
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="2">
            <AccordionHeader>Why not just use Tailwind Catalyst?</AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Catalyst is not a package—it is a closed, paid copy-paste repository of React files
                that you must manually merge into your codebase. You don't receive upstream bug
                fixes, dependency management, or SemVer releases, and it doesn't support Vue or
                Astro.
              </p>
            </AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="3">
            <AccordionHeader>Why not just use Headless UI?</AccordionHeader>
            <AccordionContent>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Headless UI has a tiny catalog (~10 components) and lacks essential enterprise
                requirements: no DataTable, no Paginator, no AppNavbar, no AppFooter, no StatsCard,
                no Slider, no Timeline, and no token system.
              </p>
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      </div>
    </section>
  );
};
