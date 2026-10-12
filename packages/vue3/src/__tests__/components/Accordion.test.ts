import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, h, type PropType } from "vue";
import Accordion from "../../components/Accordion.vue";
import AccordionPanel from "../../components/AccordionPanel.vue";
import AccordionHeader from "../../components/AccordionHeader.vue";
import AccordionContent from "../../components/AccordionContent.vue";

type Value = string | number | (string | number)[] | null;

// One harness: an Accordion with two panels ("0", "1"), driven by props so
// tests can both seed it and change `value` from the "parent" later.
const Faq = defineComponent({
  props: {
    value: { type: [String, Number, Array, null] as PropType<Value>, default: undefined },
    multiple: Boolean,
    onUpdate: { type: Function as PropType<(v: Value) => void>, default: undefined },
  },
  setup(props) {
    return () =>
      h(
        Accordion,
        { value: props.value, multiple: props.multiple, "onUpdate:value": props.onUpdate },
        {
          default: () =>
            ["0", "1"].map((v) =>
              h(
                AccordionPanel,
                { value: v, key: v },
                {
                  default: () => [
                    h(AccordionHeader, null, { default: () => `Q${v}` }),
                    h(AccordionContent, null, { default: () => `A${v}` }),
                  ],
                },
              ),
            ),
        },
      );
  },
});

const faq = (props: { value?: Value; multiple?: boolean } = {}, onUpdate?: (v: Value) => void) =>
  mount(Faq, { props: { ...props, onUpdate } });

const visible = (w: ReturnType<typeof faq>) =>
  w
    .findAll(".hf-accordion-content")
    .map((c) => (c.element as HTMLElement).style.display !== "none");

describe("Accordion", () => {
  it("opens the panel matching the initial value and collapses the rest", () => {
    const w = faq({ value: "0" });
    expect(visible(w)).toEqual([true, false]);
    expect(w.findAll(".hf-accordion-header").map((b) => b.attributes("aria-expanded"))).toEqual([
      "true",
      "false",
    ]);
  });

  it("matches numeric and string values interchangeably", () => {
    expect(visible(faq({ value: 1 }))).toEqual([false, true]);
  });

  it("starts fully collapsed without a value", () => {
    expect(visible(faq())).toEqual([false, false]);
    expect(visible(faq({ value: null }))).toEqual([false, false]);
  });

  it("switches to the clicked panel in single mode and emits its value", async () => {
    const updates: Value[] = [];
    const w = faq({ value: "0" }, (v) => updates.push(v));
    await w.findAll(".hf-accordion-header")[1].trigger("click");
    expect(visible(w)).toEqual([false, true]);
    expect(updates).toEqual(["1"]);
  });

  it("collapses the open panel when its header is clicked again", async () => {
    const updates: Value[] = [];
    const w = faq({ value: "0" }, (v) => updates.push(v));
    await w.findAll(".hf-accordion-header")[0].trigger("click");
    expect(visible(w)).toEqual([false, false]);
    expect(updates).toEqual([null]);
  });

  it("keeps several panels open in multiple mode", async () => {
    const updates: Value[] = [];
    const w = faq({ value: ["0"], multiple: true }, (v) => updates.push(v));
    const headers = w.findAll(".hf-accordion-header");
    await headers[1].trigger("click");
    expect(visible(w)).toEqual([true, true]);
    await headers[0].trigger("click");
    expect(visible(w)).toEqual([false, true]);
    expect(updates).toEqual([["0", "1"], ["1"]]);
  });

  it("follows a controlled value change from the parent", async () => {
    const w = faq({ value: "0" });
    expect(visible(w)).toEqual([true, false]);
    await w.setProps({ value: "1" });
    expect(visible(w)).toEqual([false, true]);
  });

  it("links each header to its content for assistive tech", () => {
    const w = faq({ value: "0" });
    const header = w.find(".hf-accordion-header");
    const content = w.find(".hf-accordion-content");
    expect(header.attributes("aria-controls")).toBe(content.attributes("id"));
    expect(content.attributes("aria-labelledby")).toBe(header.attributes("id"));
    expect(content.attributes("role")).toBe("region");
  });

  it("degrades to always-open static markup outside an Accordion", async () => {
    const panel = mount(AccordionPanel, {
      props: { value: "x" },
      slots: {
        default: () => [h(AccordionHeader, null, () => "Q"), h(AccordionContent, null, () => "A")],
      },
    });
    expect(panel.classes()).toContain("hf-accordion-panel--open");
    await panel.find(".hf-accordion-header").trigger("click");
    expect((panel.find(".hf-accordion-content").element as HTMLElement).style.display).not.toBe(
      "none",
    );

    const header = mount(AccordionHeader, { slots: { default: "Q" } });
    expect(header.attributes("aria-expanded")).toBeUndefined();
    await header.trigger("click");
    const content = mount(AccordionContent, { slots: { default: "A" } });
    expect((content.element as HTMLElement).style.display).not.toBe("none");
  });
});
