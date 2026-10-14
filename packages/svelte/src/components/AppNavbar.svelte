<script lang="ts">
  let className: string = "";
  export { className as class };
</script>

<header class={`hf-navbar ${className}`.trim()} {...$$restProps}>
  <div class="hf-navbar__inner flex items-center justify-between px-6 py-4">
    <div class="hf-navbar__brand flex items-center gap-3">
      <slot name="brand">
        <span class="font-bold text-lg text-white">Rivet Kit</span>
      </slot>
    </div>
    <nav class="hf-navbar__nav flex items-center gap-4">
      <slot name="links" />
      <slot />
    </nav>
    <div class="hf-navbar__actions flex items-center gap-3">
      <slot name="actions" />
    </div>
  </div>
</header>
