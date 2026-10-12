import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import type { HerbResearchConcentration } from "@herbful/shared-types";
import ConcentrationRing from "../../components/ConcentrationRing.vue";

describe("ConcentrationRing", () => {
  it("renders 4 bars regardless of concentration", () => {
    const wrapper = mount(ConcentrationRing, {
      props: { concentration: "trace" as HerbResearchConcentration },
    });
    expect(wrapper.findAll("span > span")).toHaveLength(4);
  });

  it("sets the title attribute to the concentration value", () => {
    const wrapper = mount(ConcentrationRing, {
      props: { concentration: "major" as HerbResearchConcentration },
    });
    expect(wrapper.attributes("title")).toBe("major");
  });

  it("is hidden from assistive tech", () => {
    const wrapper = mount(ConcentrationRing, {
      props: { concentration: "minor" as HerbResearchConcentration },
    });
    expect(wrapper.attributes("aria-hidden")).toBe("true");
  });

  it("gives 'very-major' concentration a taller/brighter active bar than 'trace'", () => {
    const trace = mount(ConcentrationRing, {
      props: { concentration: "trace" as HerbResearchConcentration },
    });
    const veryMajor = mount(ConcentrationRing, {
      props: { concentration: "very-major" as HerbResearchConcentration },
    });

    const traceBars = trace.findAll("span > span");
    const veryMajorBars = veryMajor.findAll("span > span");

    // Only the first bar is active ("filled") for trace concentration.
    expect(traceBars[0].classes().join(" ")).toContain("slate-400");
    expect(traceBars[3].classes().join(" ")).toContain("slate-600");

    // All four bars are active for very-major concentration.
    expect(veryMajorBars[3].classes().join(" ")).toContain("emerald-200");
  });
});
