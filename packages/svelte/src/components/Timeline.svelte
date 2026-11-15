<script lang="ts">
  interface TimelineEvent {
    status?: string;
    date?: string;
    icon?: string;
    color?: string;
    content?: string;
  }

  interface Props {
    value?: TimelineEvent[];
    layout?: "vertical" | "horizontal";
    class?: string;
    [key: string]: unknown;
  }

  let { value = [], layout = "vertical", class: className = "", ...restProps }: Props = $props();
  const layoutClass = $derived(layout === "horizontal" ? "hf-timeline--horizontal" : "");
</script>

<div
  class={`hf-timeline rk-timeline ${layoutClass} ${className}`.trim()}
  {...restProps}
>
  {#each value as item, index (index)}
    <div class="hf-timeline__event">
      <div class="hf-timeline__marker">
        <span class="hf-timeline__marker-dot"></span>
        {#if index < value.length - 1}
          <span class="hf-timeline__connector"></span>
        {/if}
      </div>
      <div class="hf-timeline__content">
        {#if item.status}
          <p class="hf-timeline__status">{item.status}</p>
        {/if}
        {#if item.date}
          <p class="hf-timeline__date">{item.date}</p>
        {/if}
        {#if item.content}
          <p class="hf-timeline__desc">{item.content}</p>
        {/if}
      </div>
    </div>
  {/each}
</div>
