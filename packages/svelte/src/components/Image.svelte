<script lang="ts">
  import type { BaseImageProps } from "@rivet-kit/core";

  interface Props extends BaseImageProps {
    class?: string;
    [key: string]: unknown;
  }

  let {
    src,
    alt = "",
    width,
    height,
    preview = false,
    class: className = "",
    ...restProps
  }: Props = $props();

  let showPreview = $state(false);
</script>

<span class={`hf-image rk-image ${preview ? "hf-image--previewable" : ""} ${className}`.trim()}>
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <img
    {src}
    {alt}
    {width}
    {height}
    class="hf-image__img"
    onclick={() => preview && (showPreview = true)}
    {...restProps}
  />
  {#if preview && showPreview}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="hf-image__preview-mask" onclick={() => (showPreview = false)}>
      <img {src} {alt} class="hf-image__preview-img" />
    </div>
  {/if}
</span>
