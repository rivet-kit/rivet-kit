<script setup lang="ts">
/**
 * HfIcon — inline SVG icon renderer for the Rivet icon set.
 *
 * Renders one of a fixed set of hand-drawn 24x24 SVG icons (see
 * `../icons/icon.types.ts` for the full `IconName` list) selected either
 * directly via `name` or indirectly via a semantic `token` (resolved through
 * `../icons/iconRegistry.ts`'s `tokenToName` map). Falls back to a generic
 * "fallback" glyph when neither resolves. Purely presentational; no
 * i18n/router dependency.
 *
 * Props:
 * - `name` (IconName, optional) — icon to render directly; takes priority
 *   over `token`.
 * - `token` (IconToken, optional) — semantic token resolved to an IconName
 *   via `tokenToName`; used when `name` is not given.
 * - `size` (number | string, optional, default `20`) — width/height; a
 *   number is treated as pixels.
 * - `decorative` (boolean, optional, default `true`) — when true, the SVG is
 *   `aria-hidden` with no `role`/`aria-label` (icon is purely decorative).
 *   When false, sets `role="img"` and an `aria-label` (from `ariaLabel`,
 *   falling back to `"icon"`).
 * - `ariaLabel` (string, optional) — accessible label used only when
 *   `decorative` is false.
 *
 * Slots: none.
 * Emits: none.
 */
import { computed } from "vue";
import { tokenToName, getRegisteredIcon, isSvgPath, type IconDefinition } from "@rivet-kit/core";
import type { IconName, IconToken } from "../icons/icon.types";

interface Props {
  name?: IconName | string;
  token?: IconToken;
  path?: string;
  paths?: string[];
  viewBox?: string;
  size?: number | string;
  decorative?: boolean;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: 20,
  decorative: true,
  name: undefined,
  token: undefined,
  path: undefined,
  paths: undefined,
  viewBox: undefined,
  ariaLabel: undefined,
});

const customDef = computed<IconDefinition | undefined>(() =>
  typeof props.name === "string" ? getRegisteredIcon(props.name) : undefined,
);

const isDirectPath = computed(() => typeof props.name === "string" && isSvgPath(props.name));

const resolvedName = computed<IconName>(() => {
  if (!customDef.value && !isDirectPath.value && props.name) {
    return props.name as IconName;
  }
  if (props.token) return tokenToName[props.token];
  return "fallback";
});

const pixelSize = computed(() => (typeof props.size === "number" ? `${props.size}px` : props.size));

const effectiveViewBox = computed(() => props.viewBox || customDef.value?.viewBox || "0 0 24 24");

const ariaLabelValue = computed(() => (props.decorative ? undefined : props.ariaLabel || "icon"));
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="effectiveViewBox"
    fill="none"
    :width="pixelSize"
    :height="pixelSize"
    :aria-hidden="decorative"
    :aria-label="ariaLabelValue"
    :role="decorative ? undefined : 'img'"
    class="hf-icon"
  >
    <!-- Direct SVG path prop (e.g. from Pictogrammers @mdi/js) -->
    <path v-if="path" :d="path" fill="currentColor" />

    <!-- Direct paths array -->
    <g v-else-if="paths && paths.length" fill="currentColor">
      <path v-for="(p, idx) in paths" :key="idx" :d="p" />
    </g>

    <!-- Direct SVG path string passed to name -->
    <path v-else-if="isDirectPath && typeof name === 'string'" :d="name" fill="currentColor" />

    <!-- Custom icon from registry -->
    <template v-else-if="customDef">
      <g v-if="customDef.paths && customDef.paths.length" :fill="customDef.fill || 'currentColor'">
        <path v-for="(p, idx) in customDef.paths" :key="idx" :d="p" />
      </g>
      <path
        v-else-if="customDef.path"
        :d="customDef.path"
        :fill="customDef.fill || 'currentColor'"
        :fill-rule="customDef.fillRule"
      />
    </template>

    <g
      v-else-if="resolvedName === 'sun'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path
        d="M12 2.8v2.3M12 18.9v2.3M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.3M18.9 12h2.3M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"
      />
    </g>

    <g
      v-else-if="resolvedName === 'moon'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M15.5 2.8a9.2 9.2 0 1 0 5.7 15.9A8.5 8.5 0 0 1 15.5 2.8z" />
    </g>

    <g
      v-else-if="resolvedName === 'palette'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path
        d="M12 3.2a8.8 8.8 0 1 0 0 17.6h1.1a2.4 2.4 0 0 0 0-4.8h-1a1.8 1.8 0 0 1 0-3.6h2.1a6 6 0 0 0 0-12H12z"
      />
      <circle cx="7.8" cy="9" r="1" fill="currentColor" stroke="none" />
      <circle cx="10.7" cy="7.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="7.1" r="1" fill="currentColor" stroke="none" />
    </g>

    <g
      v-else-if="resolvedName === 'menu'"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
    >
      <path d="M4 7.5h16M4 12h16M4 16.5h16" />
    </g>

    <g
      v-else-if="resolvedName === 'user'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="8.3" r="3.1" />
      <path d="M5.4 19.5a6.6 6.6 0 0 1 13.2 0" />
    </g>

    <g v-else-if="resolvedName === 'heart'" fill="currentColor" stroke="none">
      <path
        d="M12 20.8c-4.7-3.7-7.5-6.3-7.5-9.7A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 3.3c0 3.4-2.8 6-7.5 9.7z"
      />
    </g>

    <g
      v-else-if="resolvedName === 'book'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M5.5 4.5h9.3a3 3 0 0 1 3 3V19H8.5a3 3 0 0 0-3 3V4.5z" />
      <path d="M8.5 4.5v14.5" />
    </g>

    <g v-else-if="resolvedName === 'chartBar'" fill="currentColor" stroke="none">
      <rect x="4.5" y="12" width="3" height="7" rx="1" />
      <rect x="10.5" y="9" width="3" height="10" rx="1" />
      <rect x="16.5" y="6" width="3" height="13" rx="1" />
    </g>

    <g
      v-else-if="resolvedName === 'signOut'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M9 20H5.8A1.8 1.8 0 0 1 4 18.2V5.8A1.8 1.8 0 0 1 5.8 4H9" />
      <path d="M14 16l4-4-4-4" />
      <path d="M9.5 12H18" />
    </g>

    <g
      v-else-if="resolvedName === 'arrowLeft'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M19 12H6" />
      <path d="M11 17l-5-5 5-5" />
    </g>

    <g
      v-else-if="resolvedName === 'crown'"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linejoin="round"
    >
      <path d="M4 18h16l-1.2-8.5-4.4 3.2L12 7.6 9.6 12.7 5.2 9.5z" />
      <path d="M4.8 20h14.4" stroke-linecap="round" />
    </g>

    <g
      v-else-if="resolvedName === 'check'"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M5.5 12.5l4.2 4.2L18.5 8" />
    </g>

    <g
      v-else-if="resolvedName === 'plus'"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
    >
      <path d="M12 5v14M5 12h14" />
    </g>

    <g
      v-else-if="resolvedName === 'spinner'"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
    >
      <path d="M12 4a8 8 0 1 1-5.7 2.3" opacity="0.35" />
      <path d="M12 4a8 8 0 0 1 5.7 2.3" />
    </g>

    <g
      v-else-if="resolvedName === 'inbox'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M4.5 6.5h15l.8 9.8a1.8 1.8 0 0 1-1.8 2H5.5a1.8 1.8 0 0 1-1.8-2z" />
      <path d="M7.5 12.8h3l1.5 2h0l1.5-2h3" />
    </g>

    <g
      v-else-if="resolvedName === 'warning'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 4.5 20 19H4z" />
      <path d="M12 9.2v4.7" />
      <circle cx="12" cy="16.3" r="0.9" fill="currentColor" stroke="none" />
    </g>

    <g
      v-else-if="resolvedName === 'info'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 11.2v5" />
      <circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none" />
    </g>

    <g
      v-else-if="resolvedName === 'lock'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="5.5" y="10.5" width="13" height="9" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 1 1 7 0v2.5" />
    </g>

    <g
      v-else-if="resolvedName === 'sparkles'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 3.5 13.8 8 18.5 9.8 13.8 11.6 12 16.2 10.2 11.6 5.5 9.8 10.2 8z" />
      <path d="M5 4.5v2M4 5.5h2M19 15.5v2M18 16.5h2" />
    </g>

    <g
      v-else-if="resolvedName === 'leaf'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M19.5 4.5C9 4.5 5 10.2 5 16.2c0 2 1.6 3.3 3.5 3.3 6 0 11.7-4 11.7-14.5z" />
      <path d="M8 16c2-2.4 4.5-4.3 8.4-6.2" />
    </g>

    <g
      v-else-if="resolvedName === 'chevronDown'"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m6.5 9 5.5 5.5L17.5 9" />
    </g>

    <g
      v-else-if="resolvedName === 'list'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    >
      <path d="M9 7.5h10M9 12h10M9 16.5h10M5 7.5h.01M5 12h.01M5 16.5h.01" />
    </g>

    <g
      v-else-if="resolvedName === 'close'"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
    >
      <path d="M6.8 6.8 17.2 17.2M17.2 6.8 6.8 17.2" />
    </g>

    <g
      v-else-if="resolvedName === 'download'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 4.5v10.2" />
      <path d="m8.5 11.7 3.5 3.5 3.5-3.5" />
      <path d="M5.5 18.5h13" />
    </g>

    <g
      v-else-if="resolvedName === 'image'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="4.5" y="5.5" width="15" height="13" rx="2" />
      <circle cx="9" cy="10" r="1.2" />
      <path d="m19.5 15-4.5-4.5-5.5 5.5" />
    </g>

    <g v-else-if="resolvedName === 'heartFill'" fill="currentColor" stroke="none">
      <path
        d="M12 20.8c-4.7-3.7-7.5-6.3-7.5-9.7A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 3.3c0 3.4-2.8 6-7.5 9.7z"
      />
    </g>

    <g
      v-else-if="resolvedName === 'trash'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M5.5 7.5h13" />
      <path d="M9.2 7.5V6a1.5 1.5 0 0 1 1.5-1.5h2.6A1.5 1.5 0 0 1 14.8 6v1.5" />
      <path d="M7.2 7.5 8 19a1.7 1.7 0 0 0 1.7 1.5h4.6A1.7 1.7 0 0 0 16 19l.8-11.5" />
      <path d="M10 11v6M14 11v6" />
    </g>

    <g
      v-else-if="resolvedName === 'home'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M4.8 11.2 12 5l7.2 6.2" />
      <path d="M6.5 10.2V19h11v-8.8" />
    </g>

    <g
      v-else-if="resolvedName === 'code'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m9 8.2-3.8 3.8L9 15.8" />
      <path d="m15 8.2 3.8 3.8-3.8 3.8" />
    </g>

    <g
      v-else-if="resolvedName === 'google'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M20 12a8 8 0 1 1-2.3-5.7" />
      <path d="M20 12h-8" />
      <path d="M17.7 6.3 20 8.6" />
    </g>

    <g
      v-else-if="resolvedName === 'columns'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <rect x="4.5" y="5" width="5" height="14" rx="1.2" />
      <rect x="14.5" y="5" width="5" height="14" rx="1.2" />
    </g>

    <g
      v-else-if="resolvedName === 'chevronUp'"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m6.5 15 5.5-5.5 5.5 5.5" />
    </g>

    <g
      v-else-if="resolvedName === 'chevronRight'"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m9 6.5 5.5 5.5L9 17.5" />
    </g>

    <g
      v-else-if="resolvedName === 'search'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="11" cy="11" r="5.8" />
      <path d="m16 16 3.5 3.5" />
    </g>

    <g
      v-else-if="resolvedName === 'arrowUpRight'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M8 16 16 8" />
      <path d="M10 8h6v6" />
    </g>

    <g
      v-else-if="resolvedName === 'slidersHorizontal'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M4.5 7.5h6M14.5 7.5h5" />
      <circle cx="12.5" cy="7.5" r="2" />
      <path d="M4.5 16.5h2M10.5 16.5h9" />
      <circle cx="8.5" cy="16.5" r="2" />
    </g>

    <g
      v-else-if="resolvedName === 'link'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M9.8 14.2 14.2 9.8" />
      <path d="M8 16a3.5 3.5 0 0 1 0-5l2-2a3.5 3.5 0 0 1 5 5l-.8.8" />
      <path d="M16 8a3.5 3.5 0 0 1 0 5l-2 2a3.5 3.5 0 1 1-5-5l.8-.8" />
    </g>

    <g
      v-else-if="resolvedName === 'settings'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="2.8" />
      <path
        d="M12 5.2v1.3M12 17.5v1.3M18.8 12h-1.3M6.5 12H5.2M16.8 7.2l-.9.9M8.1 15.9l-.9.9M16.8 16.8l-.9-.9M8.1 8.1l-.9-.9"
      />
    </g>

    <g
      v-else-if="resolvedName === 'thermometer'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 5.5a2 2 0 0 0-2 2V14a4 4 0 1 0 4 0V7.5a2 2 0 0 0-2-2z" />
      <path d="M12 10.5v5" />
    </g>

    <g
      v-else-if="resolvedName === 'box'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m12 3.8 7 4v8.4l-7 4-7-4V7.8z" />
      <path d="M12 12.2 5 8.2M12 12.2l7-4M12 12.2v8" />
    </g>

    <g
      v-else-if="resolvedName === 'ban'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="m7 17 10-10" />
    </g>

    <g
      v-else-if="resolvedName === 'wave'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M3 12c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0" />
      <path d="M3 17c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0" opacity="0.4" />
    </g>

    <g
      v-else-if="resolvedName === 'eye'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M2 12S5.5 6 12 6s10 6 10 6-3.5 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.5" />
    </g>

    <g
      v-else-if="resolvedName === 'shield'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 3L4.5 6.5v5c0 4.4 3.3 8.5 7.5 9.5 4.2-1 7.5-5.1 7.5-9.5v-5L12 3z" />
      <path d="m9.5 12 1.8 1.8 3.2-3.3" />
    </g>

    <g
      v-else-if="resolvedName === 'calm'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5" stroke-width="1.4" opacity="0.6" />
    </g>

    <g
      v-else-if="resolvedName === 'wind'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M4 8.5h10.5a3 3 0 1 0-3-3" />
      <path d="M4 12h13.5a3 3 0 1 1-3 3" />
      <path d="M4 15.5h7" />
    </g>

    <g
      v-else-if="resolvedName === 'lotus'"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M12 20c0-4.4-2.5-8-6-9.5 1 4 3 7 6 9.5z" />
      <path d="M12 20c0-4.4 2.5-8 6-9.5-1 4-3 7-6 9.5z" />
      <path
        d="M12 20V9c0-2.5-1.5-4.5-3.5-5.5C9.5 7 10.5 9 12 9c1.5 0 2.5-2 3.5-5.5C13.5 4.5 12 6.5 12 9"
      />
    </g>

    <g v-else stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 12h7" />
    </g>
  </svg>
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
  :where(.hf-icon) {
    display: inline-block;
    flex-shrink: 0;
    color: currentColor;
  }
}
</style>
