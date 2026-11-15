// @ts-nocheck
import { describe, it, expect } from "vitest";
import React, { act } from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Carousel as ReactCarousel } from "../../packages/react/src/components/Carousel";
import { DataView as ReactDataView } from "../../packages/react/src/components/DataView";
import { Divider as ReactDivider } from "../../packages/react/src/components/Divider";
import { Fieldset as ReactFieldset } from "../../packages/react/src/components/Fieldset";
import { Image as ReactImage } from "../../packages/react/src/components/Image";
import { InlineMessage as ReactInlineMessage } from "../../packages/react/src/components/InlineMessage";
import { Message as ReactMessage } from "../../packages/react/src/components/Message";
import { Panel as ReactPanel } from "../../packages/react/src/components/Panel";
import { ProgressBar as ReactProgressBar } from "../../packages/react/src/components/ProgressBar";
import { ProgressSpinner as ReactProgressSpinner } from "../../packages/react/src/components/ProgressSpinner";
import { Skeleton as ReactSkeleton } from "../../packages/react/src/components/Skeleton";
import {
  Toast as ReactToast,
  useToast as useReactToast,
} from "../../packages/react/src/components/Toast";
import { Toolbar as ReactToolbar } from "../../packages/react/src/components/Toolbar";
import VueCarousel from "../../packages/vue3/src/components/Carousel.vue";
import VueDataView from "../../packages/vue3/src/components/DataView.vue";
import VueDivider from "../../packages/vue3/src/components/Divider.vue";
import VueFieldset from "../../packages/vue3/src/components/Fieldset.vue";
import VueImage from "../../packages/vue3/src/components/Image.vue";
import VueInlineMessage from "../../packages/vue3/src/components/InlineMessage.vue";
import VueMessage from "../../packages/vue3/src/components/Message.vue";
import VuePanel from "../../packages/vue3/src/components/Panel.vue";
import VueProgressBar from "../../packages/vue3/src/components/ProgressBar.vue";
import VueProgressSpinner from "../../packages/vue3/src/components/ProgressSpinner.vue";
import VueSkeleton from "../../packages/vue3/src/components/Skeleton.vue";
import VueToast from "../../packages/vue3/src/components/Toast.vue";
import { useToast as useVueToast } from "../../packages/vue3/src/compat";
import VueToolbar from "../../packages/vue3/src/components/Toolbar.vue";

describe("Panels, Media & Feedback (13 Primitives) Cross-Framework DOM Parity", () => {
  it("Panel, Fieldset, Divider, and Toolbar render matching containers and classes", () => {
    const { container: rPanel } = render(<ReactPanel header="Header">Content</ReactPanel>);
    const vPanel = mount(VuePanel, { props: { header: "Header" }, slots: { default: "Content" } });
    expect(rPanel.querySelector(".hf-panel")).not.toBeNull();
    expect(vPanel.find(".hf-panel").exists()).toBe(true);

    const { container: rFs } = render(<ReactFieldset legend="Group">Details</ReactFieldset>);
    const vFs = mount(VueFieldset, { props: { legend: "Group" }, slots: { default: "Details" } });
    expect(rFs.querySelector("fieldset.hf-fieldset")).not.toBeNull();
    expect(vFs.find("fieldset.hf-fieldset").exists()).toBe(true);

    const { container: rDiv } = render(<ReactDivider type="dashed" />);
    const vDiv = mount(VueDivider, { props: { type: "dashed" } });
    expect(rDiv.querySelector(".hf-divider--dashed")).not.toBeNull();
    expect(vDiv.find(".hf-divider--dashed").exists()).toBe(true);

    const { container: rTb } = render(<ReactToolbar start={<span>Start</span>} />);
    const vTb = mount(VueToolbar, { slots: { start: "<span>Start</span>" } });
    expect(rTb.querySelector(".hf-toolbar")).not.toBeNull();
    expect(vTb.find(".hf-toolbar").exists()).toBe(true);
  });

  it("Message, InlineMessage, ProgressBar, ProgressSpinner, Skeleton, and Toast render matching status/alert roles", () => {
    const { container: rMsg } = render(<ReactMessage severity="warn">Warning</ReactMessage>);
    const vMsg = mount(VueMessage, { props: { severity: "warn" }, slots: { default: "Warning" } });
    expect(rMsg.querySelector(".hf-message--warn")).not.toBeNull();
    expect(vMsg.find(".hf-message--warn").exists()).toBe(true);

    const { container: rInl } = render(<ReactInlineMessage severity="error" text="Err" />);
    const vInl = mount(VueInlineMessage, { props: { severity: "error", text: "Err" } });
    expect(rInl.querySelector(".hf-inline-message--error")).not.toBeNull();
    expect(vInl.find(".hf-inline-message--error").exists()).toBe(true);

    const { container: rPb } = render(<ReactProgressBar value={60} />);
    const vPb = mount(VueProgressBar, { props: { value: 60 } });
    expect(rPb.querySelector('[role="progressbar"]')).not.toBeNull();
    expect(vPb.find('[role="progressbar"]').exists()).toBe(true);

    const { container: rPs } = render(<ReactProgressSpinner />);
    const vPs = mount(VueProgressSpinner);
    expect(rPs.querySelector(".hf-progressspinner")).not.toBeNull();
    expect(vPs.find(".hf-progressspinner").exists()).toBe(true);

    const { container: rSk } = render(<ReactSkeleton width="80px" height="16px" />);
    const vSk = mount(VueSkeleton, { props: { width: "80px", height: "16px" } });
    expect(rSk.querySelector(".hf-skeleton")).not.toBeNull();
    expect(vSk.find(".hf-skeleton").exists()).toBe(true);

    const { container: rToast } = render(<ReactToast />);
    act(() => {
      useReactToast().add({ severity: "info", summary: "Saved", detail: "Record updated" });
    });
    useVueToast().add({ severity: "info", summary: "Saved", detail: "Record updated" });
    const vToast = mount(VueToast);
    expect(rToast.querySelector(".hf-toast-container")).not.toBeNull();
    expect(vToast.find(".hf-toast-container").exists()).toBe(true);
    expect(rToast.querySelector('[role="alert"]')).not.toBeNull();
    expect(vToast.find('[role="alert"]').exists()).toBe(true);
  });

  it("Carousel, DataView, and Image render matching media and collection containers", () => {
    const { container: rCar } = render(
      <ReactCarousel value={["Slide A"]} itemTemplate={(item) => <div>{item}</div>} />,
    );
    const vCar = mount(VueCarousel, { props: { value: ["Slide A"] } });
    expect(rCar.querySelector(".hf-carousel")).not.toBeNull();
    expect(vCar.find(".hf-carousel").exists()).toBe(true);

    const { container: rDv } = render(
      <ReactDataView value={["Item 1"]} itemTemplate={(item) => <div>{item}</div>} />,
    );
    const vDv = mount(VueDataView, { props: { value: ["Item 1"] } });
    expect(rDv.querySelector(".hf-dataview")).not.toBeNull();
    expect(vDv.find(".hf-dataview").exists()).toBe(true);

    const { container: rImg } = render(<ReactImage src="/photo.jpg" alt="Photo" />);
    const vImg = mount(VueImage, { props: { src: "/photo.jpg", alt: "Photo" } });
    expect(rImg.querySelector(".hf-image img")?.getAttribute("src")).toBe("/photo.jpg");
    expect(vImg.find(".hf-image img").attributes("src")).toBe("/photo.jpg");
  });
});
