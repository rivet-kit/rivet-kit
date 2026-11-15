import type { Component, JSX } from "solid-js";
import { For, Show } from "solid-js";

export interface TimelineEvent {
  status?: string;
  date?: string;
  icon?: string;
  color?: string;
  content?: JSX.Element | string;
}

export interface TimelineProps {
  id?: string;
  value?: TimelineEvent[];
  layout?: "vertical" | "horizontal";
  class?: string;
  className?: string;
}

export const Timeline: Component<TimelineProps> = (props) => {
  const items = () => props.value || [];
  const layoutClass = () => (props.layout === "horizontal" ? "hf-timeline--horizontal" : "");

  return (
    <div
      id={props.id}
      class={`hf-timeline rk-timeline ${layoutClass()} ${props.className || props.class || ""}`.trim()}
    >
      <For each={items()}>
        {(item, index) => (
          <div class="hf-timeline__event">
            <div class="hf-timeline__marker">
              <span class="hf-timeline__marker-dot" />
              <Show when={index() < items().length - 1}>
                <span class="hf-timeline__connector" />
              </Show>
            </div>
            <div class="hf-timeline__content">
              <Show when={item.status}>
                <p class="hf-timeline__status">{item.status}</p>
              </Show>
              <Show when={item.date}>
                <p class="hf-timeline__date">{item.date}</p>
              </Show>
              <Show when={item.content}>
                <p class="hf-timeline__desc">{item.content}</p>
              </Show>
            </div>
          </div>
        )}
      </For>
    </div>
  );
};

export const RkTimeline = Timeline;
export default Timeline;
