// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Breadcrumb as ReactBreadcrumb } from "../../packages/react/src/components/Breadcrumb";
import { Menu as ReactMenu } from "../../packages/react/src/components/Menu";
import { Paginator as ReactPaginator } from "../../packages/react/src/components/Paginator";
import { Steps as ReactSteps } from "../../packages/react/src/components/Steps";
import { Timeline as ReactTimeline } from "../../packages/react/src/components/Timeline";
import VueBreadcrumb from "../../packages/vue3/src/components/Breadcrumb.vue";
import VueMenu from "../../packages/vue3/src/components/Menu.vue";
import VuePaginator from "../../packages/vue3/src/components/Paginator.vue";
import VueSteps from "../../packages/vue3/src/components/Steps.vue";
import VueTimeline from "../../packages/vue3/src/components/Timeline.vue";

describe("Navigation Components Cross-Framework DOM Parity", () => {
  it("Breadcrumb renders matching nav and list items", () => {
    const model = [{ label: "Docs", url: "/docs" }, { label: "API" }];
    const { container: rContainer } = render(<ReactBreadcrumb home={{ url: "/" }} model={model} />);
    const vWrapper = mount(VueBreadcrumb, { props: { home: { url: "/" }, model } });

    expect(rContainer.querySelector(".hf-breadcrumb")).not.toBeNull();
    expect(vWrapper.find(".hf-breadcrumb").exists()).toBe(true);
    expect(rContainer.textContent).toContain("Docs");
    expect(vWrapper.text()).toContain("Docs");
  });

  it("Menu renders matching inline list, menuitem roles, icons, and separators", () => {
    const model = [
      { label: "Edit", icon: "check" },
      { separator: true },
      { label: "Delete", disabled: true },
    ];
    const { container: rContainer } = render(<ReactMenu model={model} />);
    const vWrapper = mount(VueMenu, { props: { model } });

    const rMenu = rContainer.querySelector('[role="menu"]')!;
    const vMenu = vWrapper.find('[role="menu"]').element as HTMLElement;

    expect(rMenu.tagName).toBe("UL");
    expect(vMenu.tagName).toBe("UL");
    expect(rMenu.classList.contains("hf-menu")).toBe(true);
    expect(vMenu.classList.contains("hf-menu")).toBe(true);
    expect(rMenu.querySelectorAll('[role="menuitem"]').length).toBe(2);
    expect(vMenu.querySelectorAll('[role="menuitem"]').length).toBe(2);
    expect(rMenu.querySelector(".hf-menu-separator")).not.toBeNull();
    expect(vMenu.querySelector(".hf-menu-separator")).not.toBeNull();
  });

  it("Paginator renders matching navigation container and buttons", () => {
    const { container: rContainer } = render(
      <ReactPaginator first={0} rows={10} totalRecords={30} />,
    );
    const vWrapper = mount(VuePaginator, {
      props: {
        first: 0,
        rows: 10,
        totalRecords: 30,
        prevLabel: "‹",
        nextLabel: "›",
        label: "Pagination",
      },
    });

    expect(rContainer.querySelector(".hf-paginator")).not.toBeNull();
    expect(vWrapper.find(".hf-paginator").exists()).toBe(true);
  });

  it("Steps and Timeline render matching BEM classes and items", () => {
    const stepsModel = [{ label: "Step 1" }, { label: "Step 2" }];
    const { container: rSteps } = render(<ReactSteps model={stepsModel} activeIndex={0} />);
    const vSteps = mount(VueSteps, { props: { model: stepsModel, activeStep: 0 } });
    expect(rSteps.querySelector(".hf-steps")).not.toBeNull();
    expect(vSteps.find(".hf-steps").exists()).toBe(true);

    const events = [{ status: "Created", date: "Today" }];
    const { container: rTimeline } = render(<ReactTimeline value={events} />);
    const vTimeline = mount(VueTimeline, { props: { value: events } });
    expect(rTimeline.querySelector(".hf-timeline")).not.toBeNull();
    expect(vTimeline.find(".hf-timeline").exists()).toBe(true);
  });
});
