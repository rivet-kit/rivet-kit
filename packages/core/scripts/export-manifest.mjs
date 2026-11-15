import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const coreRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(coreRoot, "../..");

const corePkg = JSON.parse(fs.readFileSync(path.join(coreRoot, "package.json"), "utf8"));
const { rivetPreset } = await import(path.join(coreRoot, "dist/theme.js"));
const { BUILTIN_GLYPHS, tokenToName } = await import(path.join(coreRoot, "dist/index.js"));

const COMPONENTS = [
  { name: "Accordion", bem: "hf-accordion", rk: "rk-accordion" },
  { name: "AppFooter", bem: "hf-app-footer", rk: "rk-app-footer" },
  { name: "AppNavbar", bem: "hf-navbar", rk: "rk-navbar" },
  { name: "Avatar", bem: "hf-avatar", rk: "rk-avatar" },
  {
    name: "Badge",
    bem: "hf-badge",
    rk: "rk-badge",
    severities: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
    sizes: ["small", "medium", "large"],
  },
  { name: "Breadcrumb", bem: "hf-breadcrumb", rk: "rk-breadcrumb" },
  {
    name: "Button",
    bem: "hf-btn",
    rk: "rk-btn",
    variants: ["solid", "outlined", "ghost", "link", "text"],
    severities: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
    sizes: ["sm", "md", "lg"],
  },
  { name: "Card", bem: "hf-card", rk: "rk-card" },
  { name: "Carousel", bem: "hf-carousel", rk: "rk-carousel" },
  { name: "Checkbox", bem: "hf-checkbox", rk: "rk-checkbox" },
  {
    name: "Chip",
    bem: "hf-chip",
    rk: "rk-chip",
    severities: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
  },
  { name: "Column", bem: "hf-column", rk: "rk-column" },
  { name: "DataTable", bem: "hf-datatable", rk: "rk-datatable" },
  { name: "DataView", bem: "hf-dataview", rk: "rk-dataview" },
  { name: "Dialog", bem: "hf-dialog", rk: "rk-dialog" },
  { name: "Divider", bem: "hf-divider", rk: "rk-divider" },
  { name: "Drawer", bem: "hf-drawer", rk: "rk-drawer" },
  { name: "Fieldset", bem: "hf-fieldset", rk: "rk-fieldset" },
  { name: "FloatLabel", bem: "hf-floatlabel", rk: "rk-floatlabel" },
  { name: "HfIcon", bem: "hf-icon", rk: "rk-icon" },
  { name: "Image", bem: "hf-image", rk: "rk-image" },
  {
    name: "InlineMessage",
    bem: "hf-inline-message",
    rk: "rk-inline-message",
    severities: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
  },
  { name: "InputNumber", bem: "hf-inputnumber", rk: "rk-inputnumber" },
  { name: "InputText", bem: "hf-inputtext", rk: "rk-inputtext" },
  { name: "Knob", bem: "hf-knob", rk: "rk-knob" },
  { name: "Menu", bem: "hf-menu", rk: "rk-menu" },
  {
    name: "Message",
    bem: "hf-message",
    rk: "rk-message",
    severities: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
  },
  { name: "MultiSelect", bem: "hf-multiselect", rk: "rk-multiselect" },
  { name: "Paginator", bem: "hf-paginator", rk: "rk-paginator" },
  { name: "Panel", bem: "hf-panel", rk: "rk-panel" },
  { name: "Password", bem: "hf-password", rk: "rk-password" },
  { name: "PremiumBadge", bem: "hf-premium-badge", rk: "rk-premium-badge" },
  { name: "ProgressBar", bem: "hf-progressbar", rk: "rk-progressbar" },
  { name: "ProgressSpinner", bem: "hf-progress-spinner", rk: "rk-progress-spinner" },
  { name: "RadioButton", bem: "hf-radiobutton", rk: "rk-radiobutton" },
  { name: "Rating", bem: "hf-rating", rk: "rk-rating" },
  { name: "Select", bem: "hf-select", rk: "rk-select" },
  { name: "Skeleton", bem: "hf-skeleton", rk: "rk-skeleton" },
  { name: "Slider", bem: "hf-slider", rk: "rk-slider" },
  { name: "StatsCard", bem: "hf-stats-card", rk: "rk-stats-card" },
  { name: "Steps", bem: "hf-steps", rk: "rk-steps" },
  { name: "Tabs", bem: "hf-tabs", rk: "rk-tabs" },
  {
    name: "Tag",
    bem: "hf-tag",
    rk: "rk-tag",
    severities: ["primary", "secondary", "success", "info", "warn", "danger", "contrast"],
  },
  { name: "Textarea", bem: "hf-textarea", rk: "rk-textarea" },
  { name: "Timeline", bem: "hf-timeline", rk: "rk-timeline" },
  { name: "Toast", bem: "hf-toast", rk: "rk-toast" },
  { name: "ToggleSwitch", bem: "hf-toggleswitch", rk: "rk-toggleswitch" },
  { name: "Toolbar", bem: "hf-toolbar", rk: "rk-toolbar" },
];

const manifest = {
  version: corePkg.version,
  name: "rivet-kit",
  preset: rivetPreset,
  tokenToName,
  icons: BUILTIN_GLYPHS,
  components: COMPONENTS,
};

const jsonStr = JSON.stringify(manifest, null, 2) + "\n";

fs.mkdirSync(path.join(coreRoot, "dist"), { recursive: true });
fs.writeFileSync(path.join(coreRoot, "dist/rivet-kit-manifest.json"), jsonStr, "utf8");
fs.writeFileSync(path.join(repoRoot, "rivet-kit-manifest.json"), jsonStr, "utf8");

console.log(
  `✅ Exported rivet-kit-manifest.json (${(Buffer.byteLength(jsonStr) / 1024).toFixed(1)} KB, ${Object.keys(BUILTIN_GLYPHS).length} icons, ${COMPONENTS.length} components)`,
);
