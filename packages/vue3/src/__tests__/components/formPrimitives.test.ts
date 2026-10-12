import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import InputText from "../../components/InputText.vue";
import InputNumber from "../../components/InputNumber.vue";
import Textarea from "../../components/Textarea.vue";
import Select from "../../components/Select.vue";
import Checkbox from "../../components/Checkbox.vue";
import RadioButton from "../../components/RadioButton.vue";
import ToggleSwitch from "../../components/ToggleSwitch.vue";
import Slider from "../../components/Slider.vue";

describe("InputText", () => {
  it("renders the model value and forwards native attributes", () => {
    const w = mount(InputText, {
      props: {
        modelValue: "sage",
        placeholder: "Item",
        disabled: true,
        required: true,
        autocomplete: "off",
        inputmode: "search",
      },
    });
    const el = w.find("input").element;
    expect(el.value).toBe("sage");
    expect(el.placeholder).toBe("Item");
    expect(el.disabled).toBe(true);
    expect(el.required).toBe(true);
    expect(el.getAttribute("autocomplete")).toBe("off");
    expect(el.getAttribute("inputmode")).toBe("search");
  });

  it("renders an empty string for a null model", () => {
    expect(mount(InputText, { props: { modelValue: null } }).find("input").element.value).toBe("");
  });

  it("emits update:modelValue and input on typing", async () => {
    const w = mount(InputText);
    await w.find("input").setValue("mint");
    expect(w.emitted("update:modelValue")).toEqual([["mint"]]);
    expect(w.emitted("input")).toEqual([["mint"]]);
  });

  it("re-emits focus and blur", async () => {
    const w = mount(InputText);
    await w.find("input").trigger("focus");
    await w.find("input").trigger("blur");
    expect(w.emitted("focus")).toHaveLength(1);
    expect(w.emitted("blur")).toHaveLength(1);
  });
});

describe("InputNumber", () => {
  it("defaults the value to 0 and the step to 1", () => {
    const el = mount(InputNumber).find("input").element;
    expect(el.value).toBe("0");
    expect(el.step).toBe("1");
  });

  it("forwards bounds, step, placeholder and disabled", () => {
    const el = mount(InputNumber, {
      props: { modelValue: 5, min: 1, max: 9, step: 2, placeholder: "°C", disabled: true },
    }).find("input").element;
    expect([el.value, el.min, el.max, el.step, el.placeholder, el.disabled]).toEqual([
      "5",
      "1",
      "9",
      "2",
      "°C",
      true,
    ]);
  });

  it("emits the typed number", async () => {
    const w = mount(InputNumber);
    await w.find("input").setValue("180");
    expect(w.emitted("update:modelValue")).toEqual([[180]]);
    expect(w.emitted("input")).toEqual([[180]]);
  });

  it("emits 0 instead of NaN for non-numeric input", async () => {
    const w = mount(InputNumber);
    const input = w.find("input");
    Object.defineProperty(input.element, "value", { value: "abc", configurable: true });
    await input.trigger("input");
    expect(w.emitted("update:modelValue")).toEqual([[0]]);
  });
});

describe("Textarea", () => {
  it("defaults to 4 rows and an empty value", () => {
    const el = mount(Textarea).find("textarea").element;
    expect(el.getAttribute("rows")).toBe("4");
    expect(el.value).toBe("");
  });

  it("forwards value, rows and native attributes", () => {
    const el = mount(Textarea, {
      props: { modelValue: "notes", rows: 2, placeholder: "p", disabled: true, required: true },
    }).find("textarea").element;
    expect([el.value, el.getAttribute("rows"), el.placeholder, el.disabled, el.required]).toEqual([
      "notes",
      "2",
      "p",
      true,
      true,
    ]);
  });

  it("emits input, focus and blur", async () => {
    const w = mount(Textarea);
    const ta = w.find("textarea");
    await ta.setValue("hello");
    await ta.trigger("focus");
    await ta.trigger("blur");
    expect(w.emitted("update:modelValue")).toEqual([["hello"]]);
    expect(w.emitted("input")).toEqual([["hello"]]);
    expect(w.emitted("focus")).toHaveLength(1);
    expect(w.emitted("blur")).toHaveLength(1);
  });
});

describe("Select", () => {
  const options = () => mount(Select, { props: { options: [] } }).findAll("option");

  it("renders no options for an empty list and a disabled placeholder when given", () => {
    expect(options()).toHaveLength(0);
    const w = mount(Select, { props: { placeholder: "Pick one" } });
    const placeholder = w.find("option");
    expect(placeholder.text()).toBe("Pick one");
    expect(placeholder.element.disabled).toBe(true);
  });

  it("renders primitive options as both value and label", () => {
    const w = mount(Select, { props: { options: ["a", 2] } });
    expect(w.findAll("option").map((o) => [o.element.value, o.text()])).toEqual([
      ["a", "a"],
      ["2", "2"],
    ]);
  });

  it("uses optionLabel/optionValue keys on object options", () => {
    const w = mount(Select, {
      props: {
        options: [
          { id: 7, name: "Seven" },
          { id: undefined, name: undefined },
        ],
        optionLabel: "name",
        optionValue: "id",
      },
    });
    expect(w.findAll("option").map((o) => [o.element.value, o.text()])).toEqual([
      ["7", "Seven"],
      ["", ""],
    ]);
  });

  it("falls back to value/label fields on object options", () => {
    const w = mount(Select, {
      props: {
        options: [{ value: "v", label: "L" }, { label: "only-label" }, { value: "only-value" }, {}],
      },
    });
    expect(w.findAll("option").map((o) => [o.element.value, o.text()])).toEqual([
      ["v", "L"],
      ["only-label", "only-label"],
      ["only-value", "only-value"],
      ["", ""],
    ]);
  });

  it("emits update:modelValue and change with the selected value", async () => {
    const w = mount(Select, { props: { options: ["a", "b"], modelValue: "a" } });
    await w.find("select").setValue("b");
    expect(w.emitted("update:modelValue")).toEqual([["b"]]);
    expect(w.emitted("change")).toEqual([["b"]]);
  });

  it("emits an array of values in multiple mode", async () => {
    const w = mount(Select, { props: { options: ["a", "b", "c"], multiple: true } });
    const opts = w.findAll("option");
    opts[0].element.selected = true;
    opts[2].element.selected = true;
    await w.find("select").trigger("change");
    expect(w.emitted("update:modelValue")).toEqual([[["a", "c"]]]);
  });

  it("forwards disabled", () => {
    expect(mount(Select, { props: { disabled: true } }).find("select").element.disabled).toBe(true);
  });
});

describe("Checkbox", () => {
  it("binary mode reflects and emits a boolean", async () => {
    const w = mount(Checkbox, { props: { binary: true, modelValue: true, inputId: "c1" } });
    const input = w.find("input");
    expect(input.element.checked).toBe(true);
    expect(input.attributes("id")).toBe("c1");
    await input.setValue(false);
    expect(w.emitted("update:modelValue")).toEqual([[false]]);
  });

  it("binary mode is unchecked for anything but true", () => {
    expect(
      mount(Checkbox, { props: { binary: true, modelValue: ["x"] } }).find("input").element.checked,
    ).toBe(false);
  });

  it("array mode is checked when the value is in the model", () => {
    expect(
      mount(Checkbox, { props: { modelValue: ["a", "b"], value: "b" } }).find("input").element
        .checked,
    ).toBe(true);
    expect(
      mount(Checkbox, { props: { modelValue: true, value: "b" } }).find("input").element.checked,
    ).toBe(false);
  });

  it("array mode adds the value when checked, without duplicating it", async () => {
    const w = mount(Checkbox, { props: { modelValue: ["a"], value: "b" } });
    await w.find("input").setValue(true);
    expect(w.emitted("update:modelValue")).toEqual([[["a", "b"]]]);

    const dup = mount(Checkbox, { props: { modelValue: ["b"], value: "b" } });
    const input = dup.find("input");
    input.element.checked = true;
    await input.trigger("change");
    expect(dup.emitted("update:modelValue")).toEqual([[["b"]]]);
  });

  it("array mode removes the value when unchecked and tolerates it being absent", async () => {
    const w = mount(Checkbox, { props: { modelValue: ["a", "b"], value: "a" } });
    await w.find("input").setValue(false);
    expect(w.emitted("update:modelValue")).toEqual([[["b"]]]);

    const absent = mount(Checkbox, { props: { modelValue: ["b"], value: "a" } });
    const input = absent.find("input");
    input.element.checked = false;
    await input.trigger("change");
    expect(absent.emitted("update:modelValue")).toEqual([[["b"]]]);
  });

  it("array mode starts from an empty list when the model is not an array", async () => {
    const w = mount(Checkbox, { props: { value: "a" } });
    await w.find("input").setValue(true);
    expect(w.emitted("update:modelValue")).toEqual([[["a"]]]);
  });

  it("forwards disabled", () => {
    expect(mount(Checkbox, { props: { disabled: true } }).element.disabled).toBe(true);
  });

  it("re-emits blur", async () => {
    const w = mount(Checkbox);
    await w.trigger("blur");
    expect(w.emitted("blur")).toHaveLength(1);
  });
});

describe("RadioButton", () => {
  it("is checked when the model equals its value and forwards attributes", () => {
    const el = mount(RadioButton, {
      props: { modelValue: "tea", value: "tea", name: "method", inputId: "r1", disabled: true },
    }).find("input").element;
    expect([el.checked, el.name, el.id, el.disabled]).toEqual([true, "method", "r1", true]);
  });

  it("emits its own value when selected", async () => {
    const w = mount(RadioButton, { props: { modelValue: "tea", value: "chew" } });
    expect(w.find("input").element.checked).toBe(false);
    await w.find("input").trigger("change");
    expect(w.emitted("update:modelValue")).toEqual([["chew"]]);
  });
});

describe("ToggleSwitch", () => {
  it("reflects state through aria-checked and the active class", () => {
    const on = mount(ToggleSwitch, { props: { modelValue: true } }).find("button");
    expect(on.attributes("aria-checked")).toBe("true");
    expect(on.classes()).toContain("hf-toggle-switch--active");
    const off = mount(ToggleSwitch).find("button");
    expect(off.attributes("aria-checked")).toBe("false");
    expect(off.classes()).not.toContain("hf-toggle-switch--active");
  });

  it("emits the inverted value on click", async () => {
    const w = mount(ToggleSwitch, { props: { modelValue: false } });
    await w.find("button").trigger("click");
    expect(w.emitted("update:modelValue")).toEqual([[true]]);
  });
});

describe("Slider", () => {
  it("single mode renders one thumb with bounds and emits a number", async () => {
    const w = mount(Slider, { props: { modelValue: 40, min: 10, max: 90, step: 5 } });
    const inputs = w.findAll("input");
    expect(inputs).toHaveLength(1);
    expect([
      inputs[0].element.value,
      inputs[0].element.min,
      inputs[0].element.max,
      inputs[0].element.step,
    ]).toEqual(["40", "10", "90", "5"]);
    await inputs[0].setValue("55");
    expect(w.emitted("update:modelValue")).toEqual([[55]]);
  });

  it("single mode falls back to min when given a tuple", () => {
    expect(
      mount(Slider, { props: { modelValue: [1, 2], min: 3 } }).find("input").element.value,
    ).toBe("3");
  });

  it("range mode renders two thumbs and clamps each to the other", async () => {
    const w = mount(Slider, { props: { modelValue: [30, 60], range: true } });
    const [lo, hi] = w.findAll("input");
    expect([lo.element.value, hi.element.value]).toEqual(["30", "60"]);

    await lo.setValue("80");
    await hi.setValue("10");
    expect(w.emitted("update:modelValue")).toEqual([[[60, 60]], [[30, 30]]]);
  });

  it("range mode falls back to [min, max] for a scalar model", () => {
    const [lo, hi] = mount(Slider, {
      props: { modelValue: 5, range: true, min: 0, max: 50 },
    }).findAll("input");
    expect([lo.element.value, hi.element.value]).toEqual(["0", "50"]);
  });
});
