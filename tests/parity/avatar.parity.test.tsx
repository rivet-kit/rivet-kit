// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Avatar as ReactAvatar } from "../../packages/react/src/components/Avatar";
import VueAvatar from "../../packages/vue3/src/components/Avatar.vue";

describe("Avatar Cross-Framework DOM Parity", () => {
  it("renders identical div container, hf-avatar class, and initials fallback", () => {
    const { container: rContainer } = render(<ReactAvatar label="John Doe" />);
    const vWrapper = mount(VueAvatar, {
      props: { label: "John Doe" },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("DIV");
    expect(vEl.tagName).toBe("DIV");

    expect(rEl.classList.contains("hf-avatar")).toBe(true);
    expect(vEl.classList.contains("hf-avatar")).toBe(true);

    expect(rEl.textContent?.trim()).toBe("JO");
    expect(vEl.textContent?.trim()).toBe("JO");
  });
});
