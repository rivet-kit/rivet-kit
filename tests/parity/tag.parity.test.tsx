// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Tag as ReactTag } from "../../packages/react/src/components/Tag";
import VueTag from "../../packages/vue3/src/components/Tag.vue";

describe("Tag Cross-Framework DOM Parity", () => {
  it("renders identical span tag, hf-tag class, and severity class modifier", () => {
    const { container: rContainer } = render(<ReactTag value="Beta" severity="warn" />);
    const vWrapper = mount(VueTag, {
      props: { value: "Beta", severity: "warn" },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("SPAN");
    expect(vEl.tagName).toBe("SPAN");

    expect(rEl.classList.contains("hf-tag")).toBe(true);
    expect(vEl.classList.contains("hf-tag")).toBe(true);

    expect(rEl.classList.contains("hf-tag--warn")).toBe(true);
    expect(vEl.classList.contains("hf-tag--warn")).toBe(true);

    expect(rEl.textContent?.trim()).toBe("Beta");
    expect(vEl.textContent?.trim()).toBe("Beta");
  });
});
