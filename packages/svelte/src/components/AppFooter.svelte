<script lang="ts">
  export let copyright: string = `© ${new Date().getFullYear()} Rivet Kit. MIT Licensed.`;
  let className: string = "";
  export { className as class };
</script>

<footer class={`hf-footer py-10 px-6 border-t border-slate-800 ${className}`.trim()} {...$$restProps}>
  <div class="hf-footer__inner max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
    <div class="hf-footer__copyright text-sm text-slate-400">
      {copyright}
    </div>
    <div class="hf-footer__links flex items-center gap-6 text-sm text-slate-400">
      <slot />
    </div>
  </div>
</footer>
