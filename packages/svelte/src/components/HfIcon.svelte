<script lang="ts">
  import {
    getRegisteredIcon,
    isSvgPath,
    getGlyph,
    tokenToName,
    type IconName,
    type IconToken,
  } from "@rivet-kit/core";

  interface Props {
    name?: string | IconName;
    token?: IconToken;
    path?: string;
    paths?: string[];
    viewBox?: string;
    size?: number | string;
    decorative?: boolean;
    ariaLabel?: string;
    stroke?: string;
    strokeWidth?: number | string;
    class?: string;
    [key: string]: unknown;
  }

  let {
    name,
    token,
    path,
    paths,
    viewBox,
    size = 20,
    decorative = true,
    ariaLabel,
    stroke,
    strokeWidth,
    class: className = "",
    ...restProps
  }: Props = $props();

  const customDef = $derived(typeof name === "string" ? getRegisteredIcon(name) : undefined);
  const isDirectPath = $derived(typeof name === "string" && isSvgPath(name));
  const resolvedName = $derived(name || (token ? tokenToName[token] : undefined));
  const glyph = $derived(
    !path && (!paths || paths.length === 0) && !isDirectPath && !customDef
      ? getGlyph(resolvedName)
      : undefined,
  );
  const pixelSize = $derived(typeof size === "number" ? `${size}px` : size);
  const ariaLabelValue = $derived(decorative ? undefined : ariaLabel || "icon");
  const effectiveViewBox = $derived(viewBox || customDef?.viewBox || glyph?.viewBox || "0 0 24 24");
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox={effectiveViewBox}
  fill="none"
  width={pixelSize}
  height={pixelSize}
  aria-hidden={decorative ? "true" : undefined}
  aria-label={ariaLabelValue}
  role={decorative ? undefined : "img"}
  class={`hf-icon ${className}`.trim()}
  {...restProps}
>
  {#if path}
    <path d={path} fill="currentColor" />
  {:else if paths && paths.length}
    <g fill="currentColor">
      {#each paths as p}
        <path d={p} />
      {/each}
    </g>
  {:else if isDirectPath && typeof name === "string"}
    <path d={name} fill="currentColor" />
  {:else if customDef}
    {#if customDef.paths && customDef.paths.length}
      <g fill={customDef.fill || "currentColor"}>
        {#each customDef.paths as p}
          <path d={p} />
        {/each}
      </g>
    {:else if customDef.path}
      <path
        d={customDef.path}
        fill={customDef.fill || "currentColor"}
        fill-rule={customDef.fillRule}
      />
    {/if}
  {:else if glyph}
    <g
      stroke={stroke || glyph.stroke || "currentColor"}
      stroke-width={strokeWidth ?? glyph.strokeWidth ?? 1.8}
      stroke-linecap={glyph.strokeLinecap}
      stroke-linejoin={glyph.strokeLinejoin}
      fill={glyph.fill || "none"}
    >
      {#each glyph.elements as el}
        {#if el.tag === "circle"}
          <circle {...el.attrs} />
        {:else if el.tag === "rect"}
          <rect {...el.attrs} />
        {:else}
          <path {...el.attrs} />
        {/if}
      {/each}
    </g>
  {/if}
</svg>
