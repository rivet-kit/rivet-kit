// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Badge as ReactBadge } from "../../packages/react/src/components/Badge";
import VueBadge from "../../packages/vue3/src/components/Badge.vue";

describe("Badge Cross-Framework DOM Parity", () => {
  it("renders identical span tag, core classes, and text content", () => {
    const { container: rContainer } = render(<ReactBadge value="99+" severity="success" />);
    const vWrapper = mount(VueBadge, {
      props: { value: "99+", severity: "success" },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("SPAN");
    expect(vEl.tagName).toBe("SPAN");

    expect(rEl.classList.contains("hf-badge")).toBe(true);
    expect(vEl.classList.contains("hf-badge")).toBe(true);

    expect(rEl.classList.contains("rk-badge")).toBe(true);
    expect(vEl.classList.contains("rk-badge")).toBe(true);

    expect(rEl.textContent?.trim()).toBe("99+");
    expect(vEl.textContent?.trim()).toBe("99+");
  });
});
