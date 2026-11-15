#!/usr/bin/env node
// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

function getFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...getFiles(fullPath, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results;
}

// 1. Gather all CSS class names defined in @rivet-kit/core
const cssFiles = getFiles(path.join(repoRoot, "packages/core/src"), [".css"]);
const definedClasses = new Set();

for (const file of cssFiles) {
  const content = fs.readFileSync(file, "utf-8");
  // Clean out comments and @import statements to prevent false tokens
  const cleaned = content.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@import[^;]+;/g, "");
  const classMatches = cleaned.matchAll(/(?<![0-9])\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g);
  for (const match of classMatches) {
    definedClasses.add(match[1]);
  }
}

// 2. Explicit dictionary of allowed dynamic class stems and their allowed variant sets
const ALLOWED_DYNAMIC_STEMS = {
  "hf-btn--": new Set([
    "solid",
    "outlined",
    "ghost",
    "link",
    "primary",
    "secondary",
    "success",
    "info",
    "warn",
    "warning",
    "danger",
    "contrast",
    "xs",
    "sm",
    "small",
    "md",
    "lg",
    "large",
    "xl",
    "rounded",
    "text",
    "icon-only",
    "loading",
  ]),
  "hf-avatar--": new Set([
    "circle",
    "square",
    "xs",
    "sm",
    "normal",
    "md",
    "large",
    "lg",
    "xlarge",
    "xl",
  ]),
  "hf-badge--": new Set([
    "primary",
    "secondary",
    "success",
    "warn",
    "warning",
    "danger",
    "error",
    "info",
    "contrast",
    "pill",
    "dot",
    "sm",
    "normal",
    "md",
    "large",
    "lg",
    "xlarge",
    "xl",
  ]),
  "hf-drawer--": new Set(["left", "right", "top", "bottom"]),
  "hf-input--": new Set(["number", "small", "sm", "large", "lg", "invalid"]),
  "hf-message--": new Set([
    "primary",
    "secondary",
    "success",
    "info",
    "warn",
    "warning",
    "error",
    "danger",
    "contrast",
  ]),
  "hf-tag--": new Set([
    "rounded",
    "primary",
    "secondary",
    "success",
    "info",
    "warn",
    "warning",
    "danger",
    "contrast",
  ]),
  "hf-toast-container--": new Set([
    "top-right",
    "top-left",
    "bottom-right",
    "bottom-left",
    "top-center",
    "bottom-center",
  ]),
  "hf-toast-item--": new Set([
    "primary",
    "secondary",
    "success",
    "info",
    "warn",
    "warning",
    "danger",
    "error",
    "contrast",
  ]),
  "hf-toast--": new Set([
    "primary",
    "secondary",
    "success",
    "info",
    "warn",
    "warning",
    "danger",
    "error",
    "contrast",
  ]),
  "hf-divider--": new Set([
    "horizontal",
    "vertical",
    "solid",
    "dashed",
    "dotted",
    "align-left",
    "align-center",
    "align-right",
  ]),
  "hf-divider--align-": new Set(["left", "center", "right"]),
  "hf-inline-message--": new Set([
    "primary",
    "secondary",
    "success",
    "info",
    "warn",
    "warning",
    "error",
    "danger",
    "contrast",
  ]),
  "hf-dataview--": new Set(["grid", "list"]),
  "hf-timeline--": new Set(["horizontal", "vertical"]),
  "hf-accordion-panel--": new Set(["open"]),
  "hf-navbar__locale-select--": new Set(["full", "compact"]),
  "hf-progressbar--": new Set(["indeterminate"]),
};

// Patterns matching unbundled Tailwind utility classes
const TAILWIND_PATTERNS = [
  /^(?:dark:|hover:|focus:|active:|disabled:|md:|lg:|sm:|xl:|2xl:)/,
  /^(?:flex|grid|inline-flex|inline-grid|block|inline-block|hidden)\b/,
  /^(?:items|justify|content|self)-(?:start|end|center|between|around|evenly|stretch|baseline)/,
  /^(?:flex-(?:row|col|wrap|nowrap|1|auto|initial|none))/,
  /^(?:gap|space-[xy])-(?:\d+|px|\[.*\])/,
  /^(?:w|h|min-w|min-h|max-w|max-h)-(?:\d+|full|screen|auto|fit|\[.*\])/,
  /^(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-(?:\d+|px|auto|\[.*\])/,
  /^(?:text|bg|border|fill|stroke)-(?:[a-z]+-\d+|white|black|transparent|current|\[.*\])/,
  /^(?:rounded|border|shadow|outline|ring|opacity|z)-(?:[a-z0-9]+|\[.*\])?$/,
  /^(?:relative|absolute|fixed|sticky|inset-\d+|top-\d+|bottom-\d+|left-\d+|right-\d+)/,
  /^(?:overflow|cursor|pointer-events|duration|transition|animate)-(?:[a-z0-9-]+)/,
];

function isTailwindClass(cls) {
  return TAILWIND_PATTERNS.some((p) => p.test(cls));
}

// 3. Scan component source files across all packages
const componentDirs = [
  path.join(repoRoot, "packages/react/src/components"),
  path.join(repoRoot, "packages/vue3/src/components"),
  path.join(repoRoot, "packages/astro/src/components"),
  path.join(repoRoot, "packages/svelte/src/components"),
  path.join(repoRoot, "packages/solid/src/components"),
];

const sourceExtensions = [".tsx", ".jsx", ".vue", ".astro", ".svelte", ".ts", ".js"];
const errors = [];

for (const dir of componentDirs) {
  const files = getFiles(dir, sourceExtensions);
  for (const file of files) {
    if (file.includes("__tests__") || file.includes(".test.") || file.includes(".spec.")) {
      continue;
    }

    const relPath = path.relative(repoRoot, file);
    const content = fs.readFileSync(file, "utf-8");
    const lines = content.split("\n");

    for (let lineNum = 1; lineNum <= lines.length; lineNum++) {
      const line = lines[lineNum - 1];
      const trimmed = line.trim();

      // Exclude comments
      if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) {
        continue;
      }

      // Check 1: Reject legacy PrimeVue classes
      const pMatches = line.matchAll(/(?<![-a-zA-Z0-9_])(p-[a-zA-Z0-9_-]+)\b/g);
      for (const m of pMatches) {
        errors.push({
          type: "legacy-primevue",
          className: m[1],
          file: relPath,
          line: lineNum,
          message: `Forbidden legacy / PrimeVue class: "${m[1]}"`,
        });
      }

      // Check 2: Match tokens starting with hf- or rk-
      const hfMatches = line.matchAll(/(?<![-a-zA-Z0-9_])((?:hf|rk)-[a-zA-Z0-9_-]+)/g);
      for (const m of hfMatches) {
        const cls = m[1];
        const idx = m.index;
        const after = line.slice(idx + cls.length);

        // Check if dynamic template expression prefix
        if (after.startsWith("${") || cls.endsWith("--") || cls.endsWith("-")) {
          const stem = cls.endsWith("--") ? cls : cls.endsWith("-") ? cls : `${cls}--`;
          if (ALLOWED_DYNAMIC_STEMS[stem] || ALLOWED_DYNAMIC_STEMS[cls]) {
            continue;
          }
        }

        // Exact match against defined classes
        if (definedClasses.has(cls)) {
          continue;
        }

        // Check against allowed dynamic expansions
        let isAllowedDynamic = false;
        for (const [stem, variants] of Object.entries(ALLOWED_DYNAMIC_STEMS)) {
          if (cls.startsWith(stem) && variants.has(cls.slice(stem.length))) {
            isAllowedDynamic = true;
            break;
          }
        }
        if (isAllowedDynamic) {
          continue;
        }

        errors.push({
          type: "undefined-class",
          className: cls,
          file: relPath,
          line: lineNum,
          message: `Undefined class: "${cls}" not in @rivet-kit/core CSS`,
        });
      }

      // Check 3: Static class attributes
      const staticAttrRegex =
        /(?<![:\w])(?:class|className)\s*=\s*(?:"([^"]*)"|\x27([^\x27]*)\x27)/g;
      for (const m of line.matchAll(staticAttrRegex)) {
        const val = m[1] ?? m[2] ?? "";
        for (const w of val.split(/\s+/)) {
          if (!w || w.startsWith("hf-") || w.startsWith("rk-") || w.startsWith("p-")) {
            continue;
          }
          if (!definedClasses.has(w)) {
            errors.push({
              type: isTailwindClass(w) ? "tailwind" : "unknown",
              className: w,
              file: relPath,
              line: lineNum,
              message: isTailwindClass(w)
                ? `Unbundled Tailwind utility class: "${w}"`
                : `Unknown / unbundled class: "${w}"`,
            });
          }
        }
      }

      // Check 4: Dynamic class expressions (Vue :class, Astro class:list, JSX/Svelte {...})
      const dynamicAttrRegex =
        /(?::class|v-bind:class|class:list)\s*=\s*(?:"([^"]*)"|\x27([^\x27]*)\x27|\{([\s\S]*?)\})|(?<![:\w])(?:class|className)\s*=\s*\{([\s\S]*?)\}/g;
      for (const m of line.matchAll(dynamicAttrRegex)) {
        const expr = m[1] ?? m[2] ?? m[3] ?? m[4] ?? "";
        const strings = [];

        // Template string static chunks
        for (const tm of expr.matchAll(/`([^`]*)`/g)) {
          strings.push(tm[1].replace(/\$\{[^}]+\}/g, " "));
        }
        // Quoted string literals inside expression
        for (const sm of expr.matchAll(/(?:"([^"]*)"|\x27([^\x27]*)\x27)/g)) {
          strings.push(sm[1] ?? sm[2] ?? "");
        }

        for (const str of strings) {
          for (const w of str.split(/\s+/)) {
            if (!w || w.startsWith("hf-") || w.startsWith("rk-") || w.startsWith("p-")) {
              continue;
            }
            if (!definedClasses.has(w)) {
              errors.push({
                type: isTailwindClass(w) ? "tailwind" : "unknown",
                className: w,
                file: relPath,
                line: lineNum,
                message: isTailwindClass(w)
                  ? `Unbundled Tailwind utility class: "${w}"`
                  : `Unknown / unbundled class: "${w}"`,
              });
            }
          }
        }
      }
    }
  }
}

// 4. Output results and exit status
if (errors.length > 0) {
  const counts = { tailwind: 0, "legacy-primevue": 0, "undefined-class": 0, unknown: 0 };
  for (const err of errors) {
    counts[err.type] = (counts[err.type] || 0) + 1;
  }

  console.error(
    `\x1b[31m✖ CSS Class Validator Error:\x1b[0m Found ${errors.length} CSS class violations:`,
  );
  console.error(
    `  - Tailwind utilities: ${counts.tailwind} | Legacy PrimeVue: ${counts["legacy-primevue"]} | Undefined: ${counts["undefined-class"]} | Unknown: ${counts.unknown}\n`,
  );

  for (const err of errors.slice(0, 50)) {
    console.error(`  - \x1b[33m[${err.type}]\x1b[0m ${err.message} at ${err.file}:${err.line}`);
  }
  if (errors.length > 50) {
    console.error(`  ... and ${errors.length - 50} more violations.`);
  }
  process.exit(1);
}

console.log(
  `\x1b[32m✔ CSS Class Validator:\x1b[0m All component CSS classes are defined in @rivet-kit/core! (${definedClasses.size} defined classes verified, exact matching enforced, 0 unbundled/legacy classes detected)`,
);
process.exit(0);
