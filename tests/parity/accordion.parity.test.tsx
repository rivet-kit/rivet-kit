// @ts-nocheck
import { h } from "vue";
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import {
  Accordion as ReactAccordion,
  AccordionPanel as ReactPanel,
  AccordionHeader as ReactHeader,
  AccordionContent as ReactContent,
} from "../../packages/react/src/components/Accordion";
import VueAccordion from "../../packages/vue3/src/components/Accordion.vue";
import VueAccordionPanel from "../../packages/vue3/src/components/AccordionPanel.vue";
import VueAccordionHeader from "../../packages/vue3/src/components/AccordionHeader.vue";
import VueAccordionContent from "../../packages/vue3/src/components/AccordionContent.vue";

describe("Accordion Cross-Framework DOM Parity", () => {
  it("renders identical container, panel, header button, and content region", () => {
    const { container: rContainer } = render(
      <ReactAccordion value="first">
        <ReactPanel value="first">
          <ReactHeader>Section 1</ReactHeader>
          <ReactContent>Panel body 1</ReactContent>
        </ReactPanel>
      </ReactAccordion>,
    );

    const vWrapper = mount(VueAccordion, {
      props: { value: "first" },
      slots: {
        default: () => [
          h(VueAccordionPanel, { value: "first" }, () => [
            h(VueAccordionHeader, () => "Section 1"),
            h(VueAccordionContent, () => "Panel body 1"),
          ]),
        ],
      },
    });

    const rRoot = rContainer.querySelector(".hf-accordion") as HTMLElement;
    const vRoot = vWrapper.find(".hf-accordion").element as HTMLElement;

    expect(rRoot).not.toBeNull();
    expect(vRoot).not.toBeNull();

    const rHeader = rRoot.querySelector(".hf-accordion-header") as HTMLButtonElement;
    const vHeader = vRoot.querySelector(".hf-accordion-header") as HTMLButtonElement;

    expect(rHeader.tagName).toBe("BUTTON");
    expect(vHeader.tagName).toBe("BUTTON");
    expect(rHeader.getAttribute("type")).toBe("button");
    expect(vHeader.getAttribute("type")).toBe("button");
    expect(rHeader.getAttribute("aria-expanded")).toBe("true");
    expect(vHeader.getAttribute("aria-expanded")).toBe("true");

    const rContent = rRoot.querySelector(".hf-accordion-content") as HTMLElement;
    const vContent = vRoot.querySelector(".hf-accordion-content") as HTMLElement;

    expect(rContent.getAttribute("role")).toBe("region");
    expect(vContent.getAttribute("role")).toBe("region");
    expect(rContent.textContent).toContain("Panel body 1");
    expect(vContent.textContent).toContain("Panel body 1");
  });
});
