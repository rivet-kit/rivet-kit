import type { BaseCardProps } from "@rivet-kit/core";
import type { Component, JSX } from "solid-js";
import { Show } from "solid-js";

export interface CardProps extends BaseCardProps<JSX.Element> {
  id?: string;
  class?: string;
  className?: string;
  children?: JSX.Element;
}

export const Card: Component<CardProps> = (props) => {
  const resolvedSubtitle = () => props.subtitle ?? props.subTitle;

  return (
    <div id={props.id} class={`hf-card rk-card ${props.className || props.class || ""}`.trim()}>
      <Show when={props.title || resolvedSubtitle()}>
        <div class="hf-card__header">
          <Show when={props.title}>
            <h3 class="hf-card__title">{props.title}</h3>
          </Show>
          <Show when={resolvedSubtitle()}>
            <p class="hf-card__subtitle">{resolvedSubtitle()}</p>
          </Show>
        </div>
      </Show>
      <div class="hf-card__content">{props.children}</div>
      <Show when={props.footer}>
        <div class="hf-card__footer">{props.footer}</div>
      </Show>
    </div>
  );
};

export const RkCard = Card;
export default Card;
