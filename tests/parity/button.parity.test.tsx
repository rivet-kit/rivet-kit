// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Button as ReactButton } from "../../packages/react/src/components/Button";
import VueButton from "../../packages/vue3/src/components/Button.vue";

describe("Button Cross-Framework DOM Parity", () => {
  it("renders identical root element, classes, and label for standard button", () => {
    const { container: rContainer } = render(
      <ReactButton severity="success" size="lg">
        Submit
      </ReactButton>,
    );
    const vWrapper = mount(VueButton, {
      props: { severity: "success", size: "lg" },
      slots: { default: "Submit" },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("BUTTON");
    expect(vEl.tagName).toBe("BUTTON");
    expect(rEl.getAttribute("type")).toBe("button");
    expect(vEl.getAttribute("type")).toBe("button");

    expect(rEl.classList.contains("hf-btn")).toBe(true);
    expect(vEl.classList.contains("hf-btn")).toBe(true);

    expect(rEl.classList.contains("hf-btn--success")).toBe(true);
    expect(vEl.classList.contains("hf-btn--success")).toBe(true);

    expect(rEl.classList.contains("hf-btn--lg")).toBe(true);
    expect(vEl.classList.contains("hf-btn--lg")).toBe(true);

    expect(rEl.textContent?.trim()).toBe("Submit");
    expect(vEl.textContent?.trim()).toBe("Submit");
  });

  it("renders identical disabled and aria-busy states when loading", () => {
    const { container: rContainer } = render(<ReactButton loading label="Processing" />);
    const vWrapper = mount(VueButton, {
      props: { loading: true, label: "Processing" },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.hasAttribute("disabled")).toBe(true);
    expect(vEl.hasAttribute("disabled")).toBe(true);

    expect(rEl.getAttribute("aria-busy")).toBe("true");
    expect(vEl.getAttribute("aria-busy")).toBe("true");

    expect(rEl.querySelector(".hf-btn__spinner")).not.toBeNull();
    expect(vEl.querySelector(".hf-btn__spinner")).not.toBeNull();
  });
});
