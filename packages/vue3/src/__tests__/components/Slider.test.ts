import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import Slider from "../../components/Slider.vue";

describe("Slider.vue", () => {
  it("renders range track, filled range bar with CSS custom properties, and distinct accessible names", async () => {
    const wrapper = mount(Slider, {
      props: {
        range: true,
        min: 100,
        max: 250,
        modelValue: [140, 215],
        minAriaLabel: "Minimum temperature",
        maxAriaLabel: "Maximum temperature",
        minAriaValueText: "140 °C",
        maxAriaValueText: "215 °C",
      },
    });

    const container = wrapper.find(".hf-slider-container");
    expect(container.attributes("style")).toContain("--hf-slider-lo:");
    expect(container.attributes("style")).toContain("--hf-slider-hi:");
    expect(wrapper.find(".hf-slider__track").exists()).toBe(true);
    expect(wrapper.find(".hf-slider__range").exists()).toBe(true);

    const inputs = wrapper.findAll('input[type="range"]');
    expect(inputs).toHaveLength(2);
    expect(inputs[0].attributes("aria-label")).toBe("Minimum temperature");
    expect(inputs[1].attributes("aria-label")).toBe("Maximum temperature");
    expect(inputs[0].attributes("aria-valuetext")).toBe("140 °C");
    expect(inputs[1].attributes("aria-valuetext")).toBe("215 °C");

    await inputs[0].setValue("160");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([[160, 215]]);
  });

  it("defaults range accessible names to Minimum and Maximum", () => {
    const wrapper = mount(Slider, {
      props: { range: true, modelValue: [20, 80] },
    });
    const inputs = wrapper.findAll('input[type="range"]');
    expect(inputs[0].attributes("aria-label")).toBe("Minimum");
    expect(inputs[1].attributes("aria-label")).toBe("Maximum");
  });
});
