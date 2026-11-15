// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Drawer as ReactDrawer } from "../../packages/react/src/components/Drawer";
import VueDrawer from "../../packages/vue3/src/components/Drawer.vue";

describe("Drawer Cross-Framework DOM Parity", () => {
  it("renders identical role, aria-modal, aria-labelledby, close button, and position classes", () => {
    const { baseElement: rBase, unmount: rUnmount } = render(
      <ReactDrawer visible portal={false} position="right" header="Drawer Header">
        Drawer Body
      </ReactDrawer>,
    );

    const vWrapper = mount(VueDrawer, {
      props: { visible: true, teleport: false, position: "right", header: "Drawer Header" },
      slots: { default: "Drawer Body" },
    });

    const rDrawer = rBase.querySelector('[role="dialog"]') as HTMLElement;
    const vDrawer = vWrapper.find('[role="dialog"]').element as HTMLElement;

    expect(rDrawer.getAttribute("aria-modal")).toBe("true");
    expect(vDrawer.getAttribute("aria-modal")).toBe("true");
    expect(rDrawer.getAttribute("aria-labelledby")).toBeTruthy();
    expect(vDrawer.getAttribute("aria-labelledby")).toBeTruthy();

    expect(rDrawer.classList.contains("hf-drawer")).toBe(true);
    expect(vDrawer.classList.contains("hf-drawer")).toBe(true);
    expect(rDrawer.classList.contains("hf-drawer--right")).toBe(true);
    expect(vDrawer.classList.contains("hf-drawer--right")).toBe(true);

    expect(rDrawer.querySelector(".hf-drawer__close")).not.toBeNull();
    expect(vDrawer.querySelector(".hf-drawer__close")).not.toBeNull();

    expect(rDrawer.querySelector(".hf-drawer__title")?.textContent).toBe("Drawer Header");
    expect(vDrawer.querySelector(".hf-drawer__title")?.textContent).toBe("Drawer Header");

    rUnmount();
    vWrapper.unmount();
  });
});
