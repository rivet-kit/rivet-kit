import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const coreRoot = path.resolve(__dirname, "..");
const srcDir = path.join(coreRoot, "src");
const distDir = path.join(coreRoot, "dist");

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// 1. Copy theme.css and theme-dark.css
fs.copyFileSync(path.join(srcDir, "theme.css"), path.join(distDir, "theme.css"));
if (fs.existsSync(path.join(srcDir, "theme-dark.css"))) {
  fs.copyFileSync(path.join(srcDir, "theme-dark.css"), path.join(distDir, "theme-dark.css"));
}

// 2. Copy modular styles directory
const srcStyles = path.join(srcDir, "styles");
const distStyles = path.join(distDir, "styles");
if (fs.existsSync(srcStyles)) {
  fs.cpSync(srcStyles, distStyles, { recursive: true });
}

// 3. Assemble bundled dist/style.css
const componentFiles = [
  "accordion.css",
  "avatar.css",
  "badge.css",
  "button.css",
  "card.css",
  "chip.css",
  "datatable.css",
  "dialog.css",
  "drawer.css",
  "footer.css",
  "input.css",
  "menu.css",
  "message.css",
  "navbar.css",
  "paginator.css",
  "rating.css",
  "select.css",
  "slider.css",
  "stats-card.css",
  "tabs.css",
  "tag.css",
  "toast.css",
  "toggle.css",
  "extended.css",
];

let bundled = `/* @rivet-kit/core — Bundled Component Styles */
@layer properties, theme, base, components, utilities;

:where(.hf-icon),
:where(.rk-icon) {
  color: currentColor;
  flex-shrink: 0;
  display: inline-block;
}
`;

for (const file of componentFiles) {
  const filePath = path.join(srcStyles, "components", file);
  if (fs.existsSync(filePath)) {
    bundled += `\n/* --- ${file} --- */\n` + fs.readFileSync(filePath, "utf-8") + "\n";
  }
}

fs.writeFileSync(path.join(distDir, "style.css"), bundled, "utf-8");
console.log("Successfully built dist/style.css and dist/theme.css");
