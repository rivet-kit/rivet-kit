// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Card as ReactCard } from "../../packages/react/src/components/Card";
import VueCard from "../../packages/vue3/src/components/Card.vue";

describe("Card Cross-Framework DOM Parity", () => {
  it("renders identical container tag, classes, and subelements (header, title, subtitle, content, footer)", () => {
    const { container: rContainer } = render(
      <ReactCard
        header={<span>Card Header</span>}
        title="Card Title"
        subtitle="Card Subtitle"
        footer={<span>Card Footer</span>}
      >
        Card Body Content
      </ReactCard>,
    );

    const vWrapper = mount(VueCard, {
      props: {
        header: "Card Header",
        title: "Card Title",
        subtitle: "Card Subtitle",
        footer: "Card Footer",
      },
      slots: {
        default: "Card Body Content",
      },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.tagName).toBe("DIV");
    expect(vEl.tagName).toBe("DIV");

    expect(rEl.classList.contains("hf-card")).toBe(true);
    expect(vEl.classList.contains("hf-card")).toBe(true);

    expect(rEl.querySelector(".hf-card__header")?.textContent).toBe("Card Header");
    expect(vEl.querySelector(".hf-card__header")?.textContent).toBe("Card Header");

    expect(rEl.querySelector(".hf-card__title")?.textContent).toBe("Card Title");
    expect(vEl.querySelector(".hf-card__title")?.textContent).toBe("Card Title");

    expect(rEl.querySelector(".hf-card__subtitle")?.textContent).toBe("Card Subtitle");
    expect(vEl.querySelector(".hf-card__subtitle")?.textContent).toBe("Card Subtitle");

    expect(rEl.querySelector(".hf-card__content")?.textContent).toContain("Card Body Content");
    expect(vEl.querySelector(".hf-card__content")?.textContent).toContain("Card Body Content");

    expect(rEl.querySelector(".hf-card__footer")?.textContent).toBe("Card Footer");
    expect(vEl.querySelector(".hf-card__footer")?.textContent).toBe("Card Footer");
  });
});
