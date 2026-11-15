import type { BaseCardProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface CardProps extends BaseCardProps {
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Card: Component<CardProps> = (props) => {
  return (
    <div id={props.id} class={`hf-card ${props.className || props.class || ""}`.trim()}>
      <Show when={props.title || props.subtitle}>
        <div class="hf-card__header">
          <Show when={props.title}>
            <h3 class="hf-card__title">{props.title}</h3>
          </Show>
          <Show when={props.subtitle}>
            <p class="hf-card__subtitle">{props.subtitle}</p>
          </Show>
        </div>
      </Show>
      <div class="hf-card__content">{props.children}</div>
    </div>
  );
};

export const RkCard = Card;
export default Card;
