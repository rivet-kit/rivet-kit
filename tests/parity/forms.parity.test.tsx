// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { Checkbox as ReactCheckbox } from "../../packages/react/src/components/Checkbox";
import { FloatLabel as ReactFloatLabel } from "../../packages/react/src/components/FloatLabel";
import { InputNumber as ReactInputNumber } from "../../packages/react/src/components/InputNumber";
import { InputText as ReactInputText } from "../../packages/react/src/components/InputText";
import { Knob as ReactKnob } from "../../packages/react/src/components/Knob";
import { Password as ReactPassword } from "../../packages/react/src/components/Password";
import { RadioButton as ReactRadioButton } from "../../packages/react/src/components/RadioButton";
import { Rating as ReactRating } from "../../packages/react/src/components/Rating";
import { Select as ReactSelect } from "../../packages/react/src/components/Select";
import { Slider as ReactSlider } from "../../packages/react/src/components/Slider";
import { Textarea as ReactTextarea } from "../../packages/react/src/components/Textarea";
import { ToggleSwitch as ReactToggleSwitch } from "../../packages/react/src/components/ToggleSwitch";
import VueCheckbox from "../../packages/vue3/src/components/Checkbox.vue";
import VueFloatLabel from "../../packages/vue3/src/components/FloatLabel.vue";
import VueInputNumber from "../../packages/vue3/src/components/InputNumber.vue";
import VueInputText from "../../packages/vue3/src/components/InputText.vue";
import VueKnob from "../../packages/vue3/src/components/Knob.vue";
import VuePassword from "../../packages/vue3/src/components/Password.vue";
import VueRadioButton from "../../packages/vue3/src/components/RadioButton.vue";
import VueRating from "../../packages/vue3/src/components/Rating.vue";
import VueSelect from "../../packages/vue3/src/components/Select.vue";
import VueSlider from "../../packages/vue3/src/components/Slider.vue";
import VueTextarea from "../../packages/vue3/src/components/Textarea.vue";
import VueToggleSwitch from "../../packages/vue3/src/components/ToggleSwitch.vue";

describe("Form Components (12 Primitives) Cross-Framework DOM Parity", () => {
  it("InputText, InputNumber, Textarea, and FloatLabel render matching tags and hf-input classes", () => {
    const { container: rText } = render(<ReactInputText value="hello" invalid />);
    const vText = mount(VueInputText, { props: { modelValue: "hello", invalid: true } });
    expect(rText.querySelector("input.hf-input")).not.toBeNull();
    expect(vText.find("input.hf-input").exists()).toBe(true);

    const { container: rNum } = render(<ReactInputNumber value={42} />);
    const vNum = mount(VueInputNumber, { props: { modelValue: 42 } });
    expect(rNum.querySelector("input.hf-input")).not.toBeNull();
    expect(vNum.find("input.hf-input").exists()).toBe(true);

    const { container: rArea } = render(<ReactTextarea value="notes" rows={4} />);
    const vArea = mount(VueTextarea, { props: { modelValue: "notes", rows: 4 } });
    expect(rArea.querySelector("textarea.hf-textarea")).not.toBeNull();
    expect(vArea.find("textarea.hf-textarea").exists()).toBe(true);

    const { container: rFloat } = render(
      <ReactFloatLabel>
        <input />
      </ReactFloatLabel>,
    );
    const vFloat = mount(VueFloatLabel, { slots: { default: "<input />" } });
    expect(rFloat.querySelector(".hf-floatlabel")).not.toBeNull();
    expect(vFloat.find(".hf-floatlabel").exists()).toBe(true);
  });

  it("Checkbox, RadioButton, ToggleSwitch, and Select render matching inputs and ARIA roles", () => {
    const { container: rCb } = render(<ReactCheckbox checked />);
    const vCb = mount(VueCheckbox, { props: { modelValue: true, binary: true } });
    expect(rCb.querySelector('input[type="checkbox"].hf-checkbox')).not.toBeNull();
    expect(vCb.find('input[type="checkbox"].hf-checkbox').exists()).toBe(true);

    const { container: rRb } = render(<ReactRadioButton value="a" checked />);
    const vRb = mount(VueRadioButton, { props: { value: "a", modelValue: "a" } });
    expect(rRb.querySelector('input[type="radio"].hf-radio')).not.toBeNull();
    expect(vRb.find('input[type="radio"].hf-radio').exists()).toBe(true);

    const { container: rSw } = render(<ReactToggleSwitch checked />);
    const vSw = mount(VueToggleSwitch, { props: { modelValue: true } });
    expect(rSw.querySelector('[role="switch"]')?.getAttribute("aria-checked")).toBe("true");
    expect(vSw.find('[role="switch"]').attributes("aria-checked")).toBe("true");

    const opts = [{ label: "One", value: "1" }];
    const { container: rSel } = render(<ReactSelect options={opts} value="1" />);
    const vSel = mount(VueSelect, { props: { options: opts, modelValue: "1" } });
    expect(rSel.querySelector("select.hf-select")).not.toBeNull();
    expect(vSel.find("select.hf-select").exists()).toBe(true);
  });

  it("Password, Slider, Rating, and Knob render matching interactive controls and ARIA attributes", () => {
    const { container: rPwd } = render(<ReactPassword value="secret" toggleMask />);
    const vPwd = mount(VuePassword, { props: { modelValue: "secret", toggleMask: true } });
    expect(rPwd.querySelector(".hf-password")).not.toBeNull();
    expect(vPwd.find(".hf-password").exists()).toBe(true);
    expect(rPwd.querySelector(".hf-password__toggle")).not.toBeNull();
    expect(vPwd.find(".hf-password__toggle").exists()).toBe(true);

    const { container: rSlider } = render(<ReactSlider value={50} />);
    const vSlider = mount(VueSlider, { props: { modelValue: 50 } });
    expect(rSlider.querySelector('[role="slider"]')).not.toBeNull();
    expect(vSlider.find('[role="slider"]').exists()).toBe(true);

    const { container: rRating } = render(<ReactRating value={3} stars={5} />);
    const vRating = mount(VueRating, { props: { modelValue: 3, stars: 5 } });
    expect(rRating.querySelector(".hf-rating")).not.toBeNull();
    expect(vRating.find(".hf-rating").exists()).toBe(true);

    const { container: rKnob } = render(<ReactKnob value={65} />);
    const vKnob = mount(VueKnob, { props: { modelValue: 65 } });
    expect(rKnob.querySelector(".hf-knob svg")).not.toBeNull();
    expect(vKnob.find(".hf-knob svg").exists()).toBe(true);
  });
});
