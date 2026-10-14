<script lang="ts">
  import {
    getRegisteredIcon,
    isSvgPath,
    type IconDefinition,
    type IconName,
    type IconToken,
  } from "@rivet-kit/core";

  export let name: string | IconName | undefined = undefined;
  export let token: IconToken | undefined = undefined;
  export let path: string | undefined = undefined;
  export let paths: string[] | undefined = undefined;
  export let viewBox: string | undefined = undefined;
  export let size: number | string = 20;
  export let decorative: boolean = true;
  export let ariaLabel: string | undefined = undefined;
  let className: string = "";
  export { className as class };

  $: customDef = typeof name === "string" ? getRegisteredIcon(name) : undefined;
  $: isDirectPath = typeof name === "string" && isSvgPath(name);
  $: pixelSize = typeof size === "number" ? `${size}px` : size;
  $: ariaLabelValue = decorative ? undefined : ariaLabel || "icon";
  $: effectiveViewBox = viewBox || customDef?.viewBox || "0 0 24 24";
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
  {...$$restProps}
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
  {:else}
    <g stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 12h7" />
    </g>
  {/if}
</svg>
