#!/usr/bin/env node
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
  const classMatches = content.matchAll(/\.([a-zA-Z0-9_-]+)/g);
  for (const match of classMatches) {
    definedClasses.add(match[1]);
  }
}

// 2. Scan component source files across all packages
const componentDirs = [
  path.join(repoRoot, "packages/react/src/components"),
  path.join(repoRoot, "packages/vue3/src/components"),
  path.join(repoRoot, "packages/astro/src/components"),
  path.join(repoRoot, "packages/svelte/src/components"),
  path.join(repoRoot, "packages/solid/src/components"),
];

const sourceExtensions = [".tsx", ".jsx", ".vue", ".astro", ".svelte", ".ts", ".js"];
const missingMap = new Map();

for (const dir of componentDirs) {
  const files = getFiles(dir, sourceExtensions);
  for (const file of files) {
    const content = fs.readFileSync(file, "utf-8");
    const lines = content.split("\n");

    for (let lineNum = 1; lineNum <= lines.length; lineNum++) {
      const line = lines[lineNum - 1];

      // Exclude comments
      if (
        line.trim().startsWith("//") ||
        line.trim().startsWith("/*") ||
        line.trim().startsWith("*")
      ) {
        continue;
      }

      // Match class names starting with hf- or rk-, excluding CSS variables (preceded by --)
      const matches = line.matchAll(/(?<![-a-zA-Z0-9_])((?:hf|rk)-[a-zA-Z0-9_-]+)\b/g);
      for (const match of matches) {
        const className = match[1];

        // If the exact class is defined in core CSS, pass
        if (definedClasses.has(className)) {
          continue;
        }

        // Handle dynamic modifier prefixes, e.g. hf-btn--
        let matchedPrefix = false;
        for (const defined of definedClasses) {
          if (defined.startsWith(className) || className.startsWith(defined)) {
            matchedPrefix = true;
            break;
          }
        }

        if (!matchedPrefix) {
          const relPath = path.relative(repoRoot, file);
          const key = `${className} (${relPath}:${lineNum})`;
          missingMap.set(key, { className, file: relPath, line: lineNum });
        }
      }
    }
  }
}

if (missingMap.size > 0) {
  console.error(
    `\x1b[31m✖ CSS Class Validator Error:\x1b[0m Found ${missingMap.size} undefined CSS classes:`,
  );
  for (const [key, info] of missingMap.entries()) {
    console.error(`  - \x1b[33m${info.className}\x1b[0m at ${info.file}:${info.line}`);
  }
  process.exit(1);
}

console.log(
  `\x1b[32m✔ CSS Class Validator:\x1b[0m All component CSS classes are defined in @rivet-kit/core! (${definedClasses.size} defined classes verified)`,
);
process.exit(0);
