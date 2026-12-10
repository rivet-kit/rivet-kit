/**
 * Bounding rectangle dimensions compatible with DOMRectReadOnly.
 */
export interface FloatingRect {
  top: number;
  left: number;
  bottom: number;
  right: number;
  width: number;
  height: number;
}

/**
 * Viewport dimensions used for collision and boundary clamping.
 */
export interface ViewportSize {
  width: number;
  height: number;
}

/**
 * Positioning options for fixed floating surfaces such as popovers and panels.
 */
export interface FloatingPositionOptions {
  /** Pixel gap between the anchor element and floating surface. */
  offset?: number;
  /** Minimum pixel inset from viewport edges. */
  margin?: number;
  /** Horizontal alignment relative to anchor edges. */
  align?: "start" | "end";
  /** Ensure floating surface is at least as wide as its anchor. */
  matchWidth?: boolean;
}

/**
 * Calculated viewport-clamped coordinates and placement direction.
 */
export interface FloatingPositionResult {
  top: number;
  left: number;
  minWidth?: number;
  placement: "bottom" | "top";
}

/**
 * Computes fixed viewport coordinates with automatic vertical flip and viewport clamping.
 */
export function computeFloatingPosition(
  anchorRect: FloatingRect,
  floatingRect: FloatingRect,
  viewport: ViewportSize,
  options: FloatingPositionOptions = {},
): FloatingPositionResult {
  const offset = options.offset ?? 4;
  const margin = options.margin ?? 8;
  const align = options.align ?? "start";
  const matchWidth = options.matchWidth ?? false;

  const width = matchWidth ? Math.max(floatingRect.width, anchorRect.width) : floatingRect.width;

  const belowTop = anchorRect.bottom + offset;
  const aboveTop = anchorRect.top - floatingRect.height - offset;
  const fitsBelow = belowTop + floatingRect.height <= viewport.height - margin;
  const fitsAbove = aboveTop >= margin;
  const spaceBelow = viewport.height - margin - anchorRect.bottom;
  const spaceAbove = anchorRect.top - margin;
  const useTop = !fitsBelow && (fitsAbove || spaceAbove > spaceBelow);

  const rawTop = useTop ? aboveTop : belowTop;
  const maxTop = Math.max(margin, viewport.height - floatingRect.height - margin);
  const top = Math.min(Math.max(margin, rawTop), maxTop);

  const rawLeft = align === "end" ? anchorRect.right - width : anchorRect.left;
  const maxLeft = Math.max(margin, viewport.width - width - margin);
  const left = Math.min(Math.max(margin, rawLeft), maxLeft);

  const result: FloatingPositionResult = {
    top,
    left,
    placement: useTop ? "top" : "bottom",
  };
  if (matchWidth) {
    result.minWidth = anchorRect.width;
  }
  return result;
}

/**
 * Applies viewport-clamped `position: fixed` coordinates to a floating element relative to its anchor.
 */
export function applyFloatingPosition(
  anchorEl: HTMLElement,
  floatingEl: HTMLElement,
  options: FloatingPositionOptions = {},
): FloatingPositionResult {
  const anchorRect = anchorEl.getBoundingClientRect();
  const floatingRect = floatingEl.getBoundingClientRect();
  const result = computeFloatingPosition(
    anchorRect,
    floatingRect,
    { width: window.innerWidth, height: window.innerHeight },
    options,
  );
  floatingEl.style.position = "fixed";
  floatingEl.style.top = `${result.top}px`;
  floatingEl.style.left = `${result.left}px`;
  if (result.minWidth !== undefined) {
    floatingEl.style.minWidth = `${result.minWidth}px`;
  }
  return result;
}
