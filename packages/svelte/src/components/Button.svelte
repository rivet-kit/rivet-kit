<script lang="ts">
  import type { BaseButtonProps } from "@rivet-kit/core";

  export let label: string | undefined = undefined;
  export let icon: string | undefined = undefined;
  export let severity: BaseButtonProps["severity"] = "primary";
  export let size: BaseButtonProps["size"] = undefined;
  export let loading: boolean = false;
  export let disabled: boolean = false;
  export let type: "button" | "submit" | "reset" = "button";
  let className: string = "";
  export { className as class };

  $: classes = [
    "hf-btn",
    severity !== "primary" ? `hf-btn--${severity}` : "",
    size ? `hf-btn--${size}` : "",
    loading ? "hf-btn--loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
</script>

<button
  {type}
  class={classes}
  disabled={disabled || loading}
  aria-busy={loading ? "true" : undefined}
  on:click
  {...$$restProps}
>
  {#if loading}
    <svg class="animate-spin mr-2" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10" stroke-opacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" />
    </svg>
  {/if}
  {#if icon && !loading}
    <span class="hf-btn__icon">{icon}</span>
  {/if}
  {#if label}
    <span class="hf-btn__label">{label}</span>
  {/if}
  <slot />
</button>
