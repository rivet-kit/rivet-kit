<script lang="ts">
  import type { BasePasswordProps } from "@rivet-kit/core";
  import HfIcon from "./HfIcon.svelte";

  interface Props extends BasePasswordProps {
    value?: string;
    placeholder?: string;
    disabled?: boolean;
    class?: string;
    [key: string]: unknown;
  }

  let {
    value = $bindable(""),
    toggleMask = true,
    placeholder,
    disabled = false,
    class: className = "",
    ...restProps
  }: Props = $props();

  let visible = $state(false);
</script>

<div class={`hf-password rk-password ${className}`.trim()}>
  <input
    type={visible ? "text" : "password"}
    bind:value
    {placeholder}
    {disabled}
    class="hf-input hf-password__input"
    {...restProps}
  />
  {#if toggleMask}
    <button
      type="button"
      tabindex="-1"
      {disabled}
      aria-label={visible ? "Hide password" : "Show password"}
      class="hf-password__toggle"
      onclick={() => (visible = !visible)}
    >
      <HfIcon name={visible ? "eye" : "lock"} size={16} />
    </button>
  {/if}
</div>
