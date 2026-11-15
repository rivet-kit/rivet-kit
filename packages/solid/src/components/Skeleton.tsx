import type { BaseSkeletonProps } from "@rivet-kit/core";
import type { Component } from "solid-js";

export interface SkeletonProps extends BaseSkeletonProps {
  id?: string;
  class?: string;
  className?: string;
}

export const Skeleton: Component<SkeletonProps> = (props) => {
  const isCircle = () => props.shape === "circle";
  const w = () => props.size ?? props.width ?? "100%";
  const h = () => props.size ?? props.height ?? (isCircle() ? "100%" : "1.2rem");

  return (
    <div
      id={props.id}
      class={`hf-skeleton rk-skeleton ${isCircle() ? "hf-skeleton--circle" : ""} ${props.className || props.class || ""}`.trim()}
      style={{
        width: String(w()),
        height: String(h()),
        "border-radius": props.borderRadius ? String(props.borderRadius) : undefined,
      }}
    />
  );
};

export const RkSkeleton = Skeleton;
export default Skeleton;
