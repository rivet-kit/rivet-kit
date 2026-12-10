import { describe, expect, it, vi } from "vitest";
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Slider } from "../../components/Slider";

describe("React Slider range mode (#42)", () => {
  it("renders visible track, filled range bar, and distinct accessible names", () => {
    const onChange = vi.fn();
    const { container } = render(
      <Slider
        range
        min={100}
        max={250}
        value={[140, 215]}
        onChange={onChange}
        minAriaLabel="Min temp"
        maxAriaLabel="Max temp"
        minAriaValueText="140 °C"
        maxAriaValueText="215 °C"
      />,
    );

    expect(container.querySelector(".hf-slider__track")).not.toBeNull();
    expect(container.querySelector(".hf-slider__range")).not.toBeNull();
    const minInput = screen.getByLabelText("Min temp");
    const maxInput = screen.getByLabelText("Max temp");
    expect(minInput.getAttribute("aria-valuetext")).toBe("140 °C");
    expect(maxInput.getAttribute("aria-valuetext")).toBe("215 °C");

    fireEvent.change(minInput, { target: { value: "160" } });
    expect(onChange).toHaveBeenCalledWith([160, 215]);

    fireEvent.change(maxInput, { target: { value: "230" } });
    expect(onChange).toHaveBeenCalledWith([140, 230]);
  });
});
