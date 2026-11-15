<script lang="ts">
  import type { BaseStepsProps } from "@rivet-kit/core";

  interface Props extends BaseStepsProps {
    onselect?: (index: number) => void;
    class?: string;
    [key: string]: unknown;
  }

  let {
    model = [],
    activeIndex = $bindable(0),
    readonly = false,
    onselect,
    class: className = "",
    ...restProps
  }: Props = $props();
</script>

<nav class={`hf-steps rk-steps ${className}`.trim()} {...restProps}>
  {#each model as step, index (index)}
    {@const isCurrent = index === activeIndex}
    {@const isCompleted = index < activeIndex}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class={`hf-steps__item ${isCurrent ? "hf-steps__item--active" : ""} ${isCompleted ? "hf-steps__item--completed" : ""}`.trim()}
      onclick={() => {
        if (!readonly) {
          activeIndex = index;
          onselect?.(index);
        }
      }}
    >
      <div class="hf-steps__number">{isCompleted ? "✓" : index + 1}</div>
      {#if step.label}
        <span class="hf-steps__label hf-steps__title">{step.label}</span>
      {/if}
    </div>
  {/each}
</nav>
