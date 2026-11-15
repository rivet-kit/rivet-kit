// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Dialog as ReactDialog } from "../../packages/react/src/components/Dialog";
import VueDialog from "../../packages/vue3/src/components/Dialog.vue";

describe("Dialog Cross-Framework DOM Parity", () => {
  it("renders identical role, aria-modal, panel, header, and backdrop structure", () => {
    const { baseElement: rBase } = render(
      <ReactDialog visible portal={false} header={<span>Modal Header</span>}>
        Modal Body
      </ReactDialog>,
    );

    const vWrapper = mount(VueDialog, {
      props: { visible: true, teleport: false, header: "Modal Header" },
      slots: { default: "Modal Body" },
    });

    const rDialog = rBase.querySelector('[role="dialog"]') as HTMLElement;
    const vDialog = vWrapper.find('[role="dialog"]').element as HTMLElement;

    expect(rDialog).not.toBeNull();
    expect(vDialog).not.toBeNull();

    expect(rDialog.getAttribute("aria-modal")).toBe("true");
    expect(vDialog.getAttribute("aria-modal")).toBe("true");

    expect(rDialog.classList.contains("hf-dialog")).toBe(true);
    expect(vDialog.classList.contains("hf-dialog")).toBe(true);

    expect(rDialog.querySelector(".hf-dialog__backdrop")).not.toBeNull();
    expect(vDialog.querySelector(".hf-dialog__backdrop")).not.toBeNull();

    expect(rDialog.querySelector(".hf-dialog__panel")).not.toBeNull();
    expect(vDialog.querySelector(".hf-dialog__panel")).not.toBeNull();

    expect(rDialog.querySelector(".hf-dialog__header")?.textContent).toBe("Modal Header");
    expect(vDialog.querySelector(".hf-dialog__header")?.textContent).toBe("Modal Header");

    expect(rDialog.querySelector(".hf-dialog__content")?.textContent).toContain("Modal Body");
    expect(vDialog.querySelector(".hf-dialog__content")?.textContent).toContain("Modal Body");
  });
});
