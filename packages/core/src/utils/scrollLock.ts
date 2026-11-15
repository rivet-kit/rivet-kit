/**
 * Centralized ref-counted body scroll lock manager for modal overlays.
 */
let lockCount = 0;
let savedOverflow = "";

export function lockBodyScroll(): void {
  if (typeof document === "undefined") return;
  if (lockCount === 0 || document.body.style.overflow !== "hidden") {
    lockCount = 0;
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  lockCount++;
}

export function unlockBodyScroll(): void {
  if (typeof document === "undefined") return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.body.style.overflow = savedOverflow;
    savedOverflow = "";
  }
}

export function getScrollLockCount(): number {
  return lockCount;
}

export function resetBodyScrollLock(): void {
  if (typeof document === "undefined") return;
  lockCount = 0;
  document.body.style.overflow = savedOverflow;
  savedOverflow = "";
}
