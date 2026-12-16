import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const coreRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(coreRoot, "../..");
const srcDir = path.join(coreRoot, "src");
const distDir = path.join(coreRoot, "dist");

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// 1. Read theme sources and build clean standard CSS light + dark token blocks
const rawThemeCss = fs.readFileSync(path.join(srcDir, "theme.css"), "utf-8");
const rawDarkCss = fs.readFileSync(path.join(srcDir, "theme-dark.css"), "utf-8");

const lightTokens = rawThemeCss
  .replace(/@import\s+["'][^"']+["'];\s*/g, "")
  .replace(/@theme\s*\{[\s\S]*?\}\s*/g, "")
  .trim();

const darkTokens = rawDarkCss.trim();
const combinedTokens = `${lightTokens}\n\n${darkTokens}\n`;
const minifyCss = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s+/gm, "")
    .replace(/\s*\n\s*/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();

const strippedTokens = minifyCss(combinedTokens);

// Standard theme.css (with Inter font import + light/dark tokens, no Tailwind @theme at-rule)
fs.writeFileSync(
  path.join(distDir, "theme.css"),
  `@import "@fontsource-variable/inter/index.css";\n\n${combinedTokens}`,
  "utf-8",
);
fs.writeFileSync(path.join(distDir, "theme-dark.css"), `${darkTokens}\n`, "utf-8");
fs.writeFileSync(path.join(distDir, "tailwind-theme.css"), rawThemeCss, "utf-8");

// 2. Copy modular styles directory
const srcStyles = path.join(srcDir, "styles");
const distStyles = path.join(distDir, "styles");
if (fs.existsSync(srcStyles)) {
  fs.cpSync(srcStyles, distStyles, { recursive: true });
}

// 3. Assemble self-contained dist/style.css (tokens + all component CSS)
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
  "navbar-drawer.css",
  "paginator.css",
  "rating.css",
  "select.css",
  "slider.css",
  "stats-card.css",
  "tabs.css",
  "tag.css",
  "toast.css",
  "toggle.css",
  "breadcrumb.css",
  "divider.css",
  "progress-bar.css",
  "carousel.css",
  "dataview.css",
  "fieldset.css",
  "floatlabel.css",
  "image.css",
  "knob.css",
  "multiselect.css",
  "panel.css",
  "premium-badge.css",
  "progress-spinner.css",
  "skeleton.css",
  "steps.css",
  "timeline.css",
  "toolbar.css",
];

let componentsCss = "";
for (const file of componentFiles) {
  const filePath = path.join(srcStyles, "components", file);
  if (fs.existsSync(filePath)) {
    const raw = minifyCss(fs.readFileSync(filePath, "utf-8"));
    componentsCss += `\n${raw}\n`;
  }
}

const bundled = `/* @rivet-kit/core — Self-Contained Design Tokens & Component Styles */
@layer properties, theme, base, components, utilities;

${strippedTokens}

:where(.hf-icon),
:where(.rk-icon) {
  color: currentColor;
  flex-shrink: 0;
  display: inline-block;
}
${componentsCss}`;

fs.writeFileSync(path.join(distDir, "style.css"), bundled, "utf-8");

// 4. Synchronize self-contained CSS assets to Rust & Go packages
const nativeAssetDirs = [
  path.join(repoRoot, "crates/rivet-kit/assets"),
  path.join(repoRoot, "pkg/rivetkit/assets"),
];
for (const assetDir of nativeAssetDirs) {
  if (fs.existsSync(assetDir)) {
    fs.writeFileSync(path.join(assetDir, "style.css"), bundled, "utf-8");
    fs.writeFileSync(path.join(assetDir, "theme.css"), combinedTokens, "utf-8");
  }
}

console.log(
  `Successfully built self-contained dist/style.css (${(Buffer.byteLength(bundled) / 1024).toFixed(1)} KB) and dist/theme.css`,
);
