<script lang="ts">
  export let title: string | undefined = undefined;
  export let subtitle: string | undefined = undefined;
  let className: string = "";
  export { className as class };
</script>

<div class={`hf-card ${className}`.trim()} {...$$restProps}>
  {#if title || subtitle}
    <div class="hf-card__header mb-4">
      {#if title}
        <h3 class="hf-card__title text-lg font-bold text-white">{title}</h3>
      {/if}
      {#if subtitle}
        <p class="hf-card__subtitle text-sm text-emerald-400/80 mt-0.5">{subtitle}</p>
      {/if}
    </div>
  {/if}
  <div class="hf-card__body">
    <slot />
  </div>
</div>
