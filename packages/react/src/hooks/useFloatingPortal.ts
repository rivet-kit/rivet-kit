import { useCallback, useEffect, type RefObject } from "react";
import { applyFloatingPosition, type FloatingPositionOptions } from "@rivet-kit/core";

/**
 * Configuration for positioning a floating overlay panel and dismissing it on outside clicks.
 */
export interface UseFloatingPortalOptions {
  /** Whether the floating panel is currently open. */
  isOpen: boolean;
  /** Whether the panel is portalled to `document.body` and positioned with fixed coordinates. */
  teleport: boolean;
  /** Anchor element reference used to compute floating coordinates. */
  anchorRef: RefObject<HTMLElement | null>;
  /** Floating panel element reference to position and include in inside-click checks. */
  panelRef: RefObject<HTMLElement | null>;
  /** Optional container reference whose descendants are also treated as inside clicks. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Optional callback invoked when a click occurs outside container and panel. */
  onOutsideClick?: () => void;
  /** Positioning options forwarded to `@rivet-kit/core`'s `applyFloatingPosition`. */
  positionOptions?: FloatingPositionOptions;
}

/**
 * Synchronizes floating portal coordinates on open, scroll, and resize, and closes
 * the floating overlay when a click occurs outside the anchor and panel.
 */
export function useFloatingPortal({
  isOpen,
  teleport,
  anchorRef,
  panelRef,
  containerRef,
  onOutsideClick,
  positionOptions,
}: UseFloatingPortalOptions): () => void {
  const matchWidth = positionOptions?.matchWidth;
  const offset = positionOptions?.offset;
  const align = positionOptions?.align;

  const reposition = useCallback(() => {
    if (!teleport || !isOpen) return;
    if (anchorRef.current && panelRef.current) {
      applyFloatingPosition(anchorRef.current, panelRef.current, {
        matchWidth,
        offset,
        align,
      });
    }
  }, [teleport, isOpen, anchorRef, panelRef, matchWidth, offset, align]);

  useEffect(() => {
    if (!isOpen) return;
    reposition();

    const handleClickOutside = (e: MouseEvent) => {
      if (!onOutsideClick) return;
      const target = e.target as Node | null;
      if (!target) return;
      if (containerRef?.current?.contains(target)) return;
      if (anchorRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      onOutsideClick();
    };

    document.addEventListener("click", handleClickOutside);
    if (teleport && typeof window !== "undefined") {
      window.addEventListener("scroll", reposition, true);
      window.addEventListener("resize", reposition);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
      if (teleport && typeof window !== "undefined") {
        window.removeEventListener("scroll", reposition, true);
        window.removeEventListener("resize", reposition);
      }
    };
  }, [isOpen, teleport, anchorRef, panelRef, containerRef, onOutsideClick, reposition]);

  return reposition;
}
