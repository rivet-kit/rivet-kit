/**
 * Svelte action that optionally teleports a DOM element to `document.body`.
 * No-ops safely during SSR (`typeof document === "undefined"`).
 */
export function portal(node: HTMLElement, enabled = true) {
  let placeholder: Comment | null = null;

  function apply(shouldPortal: boolean) {
    if (typeof document === "undefined") return;
    if (shouldPortal) {
      if (node.parentNode && node.parentNode !== document.body) {
        placeholder = document.createComment("rivet-portal");
        node.parentNode.insertBefore(placeholder, node);
      }
      if (node.parentNode !== document.body) {
        document.body.appendChild(node);
      }
    } else if (placeholder && placeholder.parentNode) {
      placeholder.parentNode.insertBefore(node, placeholder);
      placeholder.remove();
      placeholder = null;
    }
  }

  apply(enabled);

  return {
    update(nextEnabled: boolean) {
      apply(nextEnabled);
    },
    destroy() {
      placeholder?.remove();
      placeholder = null;
      node.remove();
    },
  };
}
