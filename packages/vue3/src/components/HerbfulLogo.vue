<script setup lang="ts">
/**
 * HerbfullLogo — the Herbful wordmark + leaf icon lockup.
 *
 * Renders a hand-drawn leaf SVG next to the "Herbful" wordmark, both sized
 * from `size` and colored from `variant`. Purely presentational; no
 * i18n/router dependency.
 *
 * Props:
 * - `size` ("sm" | "md" | "lg" | "xl", optional, default `"md"`) — controls
 *   both the icon and wordmark font size (24px/36px/48px/64px).
 * - `variant` ("default" | "light" | "dark", optional, default `"default"`)
 *   — `"default"` inherits the surrounding text color; `"light"`/`"dark"`
 *   force an explicit color (`#ffffff` / `#0c1a10`).
 *
 * Slots: none.
 * Emits: none.
 */
withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg" | "xl";
    variant?: "default" | "light" | "dark";
  }>(),
  {
    size: "md",
    variant: "default",
  }
);

const sizeMap: Record<string, string> = {
  sm: "24px",
  md: "36px",
  lg: "48px",
  xl: "64px",
};

const variantColorMap: Record<string, string | undefined> = {
  default: undefined,
  light: "#ffffff",
  dark: "#0c1a10",
};
</script>

<template>
  <span
    class="inline-flex items-center gap-2 select-none"
    :style="variantColorMap[variant] ? { color: variantColorMap[variant] } : {}"
    aria-label="Herbful"
  >
    <!-- Herb leaf icon -->
    <svg
      :width="sizeMap[size]"
      :height="sizeMap[size]"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M12 2C7.5 2 4 5.8 4 10.5c0 2.8 1.3 5.3 3.3 6.9L6 21h12l-1.3-3.6C18.7 15.8 20 13.3 20 10.5 20 5.8 16.5 2 12 2zm0 2c3.3 0 6 3 6 6.5 0 2.1-1 4-2.6 5.2l-.7.5.8 2.3H8.5l.8-2.3-.7-.5C7 14.5 6 12.6 6 10.5 6 7 8.7 4 12 4zm0 1.5c-2.5 0-4.5 2.2-4.5 5 0 1.5.6 2.9 1.7 3.8L10.5 15h3l1.3-0.7c1.1-.9 1.7-2.3 1.7-3.8 0-2.8-2-5-4.5-5z"
      />
    </svg>
    <!-- Brand name -->
    <span
      class="font-semibold tracking-tight leading-none"
      :style="{ fontSize: sizeMap[size] }"
    >Herbful</span>
  </span>
</template>
