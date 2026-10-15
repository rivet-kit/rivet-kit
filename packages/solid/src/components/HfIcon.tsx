import {
  getRegisteredIcon,
  isSvgPath,
  type IconDefinition,
  type BaseHfIconProps,
} from "@rivet-kit/core";
import type { Component } from "solid-js";
import { createMemo, Show, For } from "solid-js";

export interface HfIconProps extends BaseHfIconProps {
  id?: string;
  class?: string;
  className?: string;
}

export const HfIcon: Component<HfIconProps> = (props) => {
  const customDef = createMemo<IconDefinition | undefined>(() =>
    typeof props.name === "string" ? getRegisteredIcon(props.name) : undefined,
  );

  const isDirectPath = createMemo(() => typeof props.name === "string" && isSvgPath(props.name));

  const pixelSize = createMemo(() =>
    typeof props.size === "number" ? `${props.size}px` : props.size || "20px",
  );

  const effectiveViewBox = createMemo(() => props.viewBox || customDef()?.viewBox || "0 0 24 24");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={effectiveViewBox()}
      fill="none"
      width={pixelSize()}
      height={pixelSize()}
      aria-hidden={props.decorative !== false ? true : undefined}
      aria-label={props.decorative === false ? props.ariaLabel || "icon" : undefined}
      role={props.decorative === false ? "img" : undefined}
      class={`hf-icon ${props.className || props.class || ""}`.trim()}
    >
      <Show when={props.path}>
        <path d={props.path} fill="currentColor" />
      </Show>

      <Show when={!props.path && props.paths && props.paths.length > 0}>
        <g fill="currentColor">
          <For each={props.paths}>{(p) => <path d={p} />}</For>
        </g>
      </Show>

      <Show
        when={
          !props.path &&
          (!props.paths || props.paths.length === 0) &&
          isDirectPath() &&
          typeof props.name === "string"
        }
      >
        <path d={props.name} fill="currentColor" />
      </Show>

      <Show
        when={
          !props.path &&
          (!props.paths || props.paths.length === 0) &&
          !isDirectPath() &&
          customDef()
        }
      >
        {(def) => (
          <Show
            when={def().paths && def().paths!.length > 0}
            fallback={
              <path d={def().path} fill={def().fill || "currentColor"} fill-rule={def().fillRule} />
            }
          >
            <g fill={def().fill || "currentColor"}>
              <For each={def().paths}>{(p) => <path d={p} />}</For>
            </g>
          </Show>
        )}
      </Show>

      <Show
        when={
          !props.path &&
          (!props.paths || props.paths.length === 0) &&
          !isDirectPath() &&
          !customDef()
        }
      >
        <g stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 12h7" />
        </g>
      </Show>
    </svg>
  );
};

export const RkIcon = HfIcon;
export default HfIcon;
