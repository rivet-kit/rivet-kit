<script setup lang="ts">
import { computed } from "vue";
import {
  tokenToName,
  getRegisteredIcon,
  isSvgPath,
  getGlyph,
  type IconDefinition,
  type IconName,
  type IconToken,
} from "@rivet-kit/core";

interface Props {
  name?: IconName | string;
  token?: IconToken;
  path?: string;
  paths?: string[];
  viewBox?: string;
  size?: number | string;
  decorative?: boolean;
  ariaLabel?: string;
  stroke?: string;
  strokeWidth?: number | string;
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
  stroke: undefined,
  strokeWidth: undefined,
});

const customDef = computed<IconDefinition | undefined>(() =>
  typeof props.name === "string" ? getRegisteredIcon(props.name) : undefined,
);

const isDirect = computed(() => typeof props.name === "string" && isSvgPath(props.name));

const resolvedName = computed(
  () => props.name || (props.token ? tokenToName[props.token] : undefined),
);

const glyph = computed(() => {
  if (props.path || (props.paths && props.paths.length > 0) || isDirect.value || customDef.value) {
    return undefined;
  }
  return getGlyph(resolvedName.value);
});

const effectiveViewBox = computed(
  () => props.viewBox || customDef.value?.viewBox || glyph.value?.viewBox || "0 0 24 24",
);

const pixelSize = computed(() => (typeof props.size === "number" ? `${props.size}px` : props.size));
const ariaLabelValue = computed(() => (props.decorative ? undefined : props.ariaLabel || "icon"));
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="effectiveViewBox"
    fill="none"
    :width="pixelSize"
    :height="pixelSize"
    :aria-hidden="decorative ? 'true' : 'false'"
    :aria-label="ariaLabelValue"
    :role="decorative ? undefined : 'img'"
    class="hf-icon"
  >
    <!-- Direct path prop -->
    <path v-if="path" :d="path" fill="currentColor" />

    <!-- Multiple paths prop -->
    <g v-else-if="paths && paths.length > 0" fill="currentColor">
      <path v-for="(p, idx) in paths" :key="idx" :d="p" />
    </g>

    <!-- Direct SVG path string in name -->
    <path v-else-if="isDirect && typeof name === 'string'" :d="name" fill="currentColor" />

    <!-- Custom registered icon definition -->
    <g v-else-if="customDef">
      <template v-if="customDef.paths && customDef.paths.length > 0">
        <path
          v-for="(p, idx) in customDef.paths"
          :key="idx"
          :d="p"
          :fill="customDef.fill || 'currentColor'"
        />
      </template>
      <path
        v-else
        :d="customDef.path"
        :fill="customDef.fill || 'currentColor'"
        :fill-rule="customDef.fillRule"
      />
    </g>

    <!-- Centralized built-in glyph renderer -->
    <g
      v-else-if="glyph"
      :stroke="stroke || glyph.stroke || 'currentColor'"
      :stroke-width="strokeWidth ?? glyph.strokeWidth ?? 1.8"
      :stroke-linecap="glyph.strokeLinecap"
      :stroke-linejoin="glyph.strokeLinejoin"
      :fill="glyph.fill || 'none'"
    >
      <template v-for="(el, idx) in glyph.elements" :key="idx">
        <circle v-if="el.tag === 'circle'" v-bind="el.attrs" />
        <rect v-else-if="el.tag === 'rect'" v-bind="el.attrs" />
        <path v-else v-bind="el.attrs" />
      </template>
    </g>
  </svg>
</template>
