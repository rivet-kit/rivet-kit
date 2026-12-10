// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import { MultiSelect as ReactMultiSelect } from "../../packages/react/src/components/MultiSelect";
import VueMultiSelect from "../../packages/vue3/src/components/MultiSelect.vue";

describe("MultiSelect Cross-Framework DOM Parity", () => {
  const options = [
    { label: "Alpha", value: "a" },
    { label: "Beta", value: "b" },
  ];

  it("renders identical container, combobox role, listbox panel, and BEM classes", async () => {
    const { container: rContainer } = render(
      <ReactMultiSelect options={options} value={["a"]} teleport={false} />,
    );
    const vWrapper = mount(VueMultiSelect, {
      props: { options, modelValue: ["a"], teleport: false },
    });

    const rEl = rContainer.firstElementChild as HTMLElement;
    const vEl = vWrapper.element as HTMLElement;

    expect(rEl.classList.contains("hf-multiselect")).toBe(true);
    expect(vEl.classList.contains("hf-multiselect")).toBe(true);
    expect(rEl.classList.contains("rk-multiselect")).toBe(true);
    expect(vEl.classList.contains("rk-multiselect")).toBe(true);

    const rCombo = rEl.querySelector('[role="combobox"]')!;
    const vCombo = vEl.querySelector('[role="combobox"]')!;
    expect(rCombo).not.toBeNull();
    expect(vCombo).not.toBeNull();
    expect(rCombo.classList.contains("hf-multiselect__trigger")).toBe(true);
    expect(vCombo.classList.contains("hf-multiselect__trigger")).toBe(true);

    fireEvent.click(rCombo);
    await vWrapper.find('[role="combobox"]').trigger("click");

    expect(rEl.querySelector('[role="listbox"]')).not.toBeNull();
    expect(vEl.querySelector('[role="listbox"]')).not.toBeNull();
    expect(rEl.querySelectorAll('[role="option"]').length).toBe(2);
    expect(vEl.querySelectorAll('[role="option"]').length).toBe(2);
  });
});
