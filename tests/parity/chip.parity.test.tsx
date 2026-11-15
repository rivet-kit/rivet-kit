// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Chip as ReactChip } from "../../packages/react/src/components/Chip";
import VueChip from "../../packages/vue3/src/components/Chip.vue";

describe("Chip Cross-Framework DOM Parity", () => {
  it("renders identical div container, hf-chip and rk-chip classes, and label text", () => {
    const { container: rContainer } = render(<ReactChip label="Design" />);
    const vWrapper = mount(VueChip, {
      props: { label: "Design" },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("DIV");
    expect(vEl.tagName).toBe("DIV");

    expect(rEl.classList.contains("hf-chip")).toBe(true);
    expect(vEl.classList.contains("hf-chip")).toBe(true);

    expect(rEl.classList.contains("rk-chip")).toBe(true);
    expect(vEl.classList.contains("rk-chip")).toBe(true);

    expect(rEl.textContent?.trim()).toBe("Design");
    expect(vEl.textContent?.trim()).toBe("Design");
  });

  it("renders removable close button when removable prop is true", () => {
    const { container: rContainer } = render(<ReactChip label="Removable" removable />);
    const vWrapper = mount(VueChip, {
      props: { label: "Removable", removable: true },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    const rBtn = rEl.querySelector("button");
    const vBtn = vEl.querySelector("button");

    expect(rBtn).not.toBeNull();
    expect(vBtn).not.toBeNull();
    expect(rBtn?.textContent?.trim()).toBe("×");
    expect(vBtn?.textContent?.trim()).toBe("×");
  });
});
