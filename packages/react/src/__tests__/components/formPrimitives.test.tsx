import { describe, it, expect, vi } from "vitest";
import React, { createRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "../../components/Button";
import { InputText } from "../../components/InputText";
import { InputNumber } from "../../components/InputNumber";
import { Textarea } from "../../components/Textarea";
import { Password } from "../../components/Password";
import { Checkbox } from "../../components/Checkbox";
import { RadioButton } from "../../components/RadioButton";
import { ToggleSwitch } from "../../components/ToggleSwitch";
import { Select } from "../../components/Select";
import { MultiSelect } from "../../components/MultiSelect";
import { FloatLabel } from "../../components/FloatLabel";
import { Slider } from "../../components/Slider";
import { Rating } from "../../components/Rating";
import { Knob } from "../../components/Knob";

describe("React Form Primitives", () => {
  describe("Button", () => {
    it("renders label, icon, and handles clicks", () => {
      const handleClick = vi.fn();
      render(
        <Button label="Save" icon="check" variant="secondary" size="lg" onClick={handleClick} />,
      );
      const btn = screen.getByRole("button", { name: /Save/i });
      expect(btn.className).toContain("hf-btn--secondary");
      expect(btn.className).toContain("hf-btn--lg");
      fireEvent.click(btn);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("supports size and severity variants, rounded, and text styles", () => {
      const { rerender } = render(
        <Button label="Small" size="small" severity="danger" rounded text />,
      );
      const btn = screen.getByRole("button", { name: "Small" });
      expect(btn.className).toContain("hf-btn--sm");
      expect(btn.className).toContain("hf-btn--danger");
      expect(btn.className).toContain("hf-btn--rounded");
      expect(btn.className).toContain("hf-btn--text");

      rerender(<Button label="Large" size="large" />);
      expect(screen.getByRole("button", { name: "Large" }).className).toContain("hf-btn--lg");
    });

    it("renders children when provided", () => {
      render(
        <Button>
          <span>Custom Child</span>
        </Button>,
      );
      expect(screen.getByText("Custom Child")).toBeDefined();
    });

    it("disables interaction when loading or disabled", () => {
      const handleClick = vi.fn();
      const { rerender } = render(<Button label="Go" loading onClick={handleClick} />);
      const btn = screen.getByRole("button");
      expect(btn.className).toContain("hf-btn--loading");
      fireEvent.click(btn);
      expect(handleClick).not.toHaveBeenCalled();

      rerender(<Button label="Go" disabled onClick={handleClick} />);
      fireEvent.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("InputText", () => {
    it("forwards ref and handles text input", () => {
      const ref = createRef<HTMLInputElement>();
      const handleChange = vi.fn();
      render(
        <InputText
          ref={ref}
          placeholder="Type here"
          onChange={handleChange}
          className="custom-input"
        />,
      );
      expect(ref.current).toBeInstanceOf(HTMLInputElement);
      const input = screen.getByPlaceholderText("Type here");
      fireEvent.change(input, { target: { value: "Hello" } });
      expect(handleChange).toHaveBeenCalled();

      render(<InputText size="large" invalid placeholder="Invalid Input" />);
      const invalidInput = screen.getByPlaceholderText("Invalid Input");
      expect(invalidInput.className).toContain("hf-input--large");
      expect(invalidInput.className).toContain("hf-input--invalid");
    });
  });

  describe("InputNumber", () => {
    it("handles number parsing, empty string, and bounds", () => {
      const handleChange = vi.fn();
      render(
        <InputNumber
          value={42}
          min={0}
          max={100}
          step={2}
          onChange={handleChange}
          placeholder="Number"
        />,
      );
      const input = screen.getByPlaceholderText("Number") as HTMLInputElement;
      expect(input.value).toBe("42");

      fireEvent.change(input, { target: { value: "50" } });
      expect(handleChange).toHaveBeenCalledWith(50);

      fireEvent.change(input, { target: { value: "" } });
      expect(handleChange).toHaveBeenCalledWith(undefined);
    });
  });

  describe("Textarea", () => {
    it("forwards ref and sets rows", () => {
      const ref = createRef<HTMLTextAreaElement>();
      render(<Textarea ref={ref} rows={5} placeholder="Notes" />);
      expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
      const ta = screen.getByPlaceholderText("Notes");
      expect(ta.getAttribute("rows")).toBe("5");
    });
  });

  describe("Password", () => {
    it("toggles password visibility with mask button", () => {
      const ref = createRef<HTMLInputElement>();
      render(<Password ref={ref} placeholder="Enter secret" />);
      expect(ref.current).toBeInstanceOf(HTMLInputElement);

      const input = screen.getByPlaceholderText("Enter secret");
      expect(input.getAttribute("type")).toBe("password");

      const toggle = screen.getByLabelText("Show password");
      fireEvent.click(toggle);
      expect(input.getAttribute("type")).toBe("text");
      expect(screen.getByLabelText("Hide password")).toBeDefined();

      fireEvent.click(screen.getByLabelText("Hide password"));
      expect(input.getAttribute("type")).toBe("password");
    });

    it("hides mask toggle button when toggleMask is false", () => {
      render(<Password toggleMask={false} placeholder="No mask" />);
      expect(screen.queryByLabelText(/password/i)).toBeNull();
    });
  });

  describe("Checkbox & RadioButton", () => {
    it("handles Checkbox changes", () => {
      const handleCheck = vi.fn();
      render(<Checkbox checked={false} onChange={handleCheck} data-testid="cb" />);
      fireEvent.click(screen.getByTestId("cb"));
      expect(handleCheck).toHaveBeenCalledWith(true);
    });

    it("handles RadioButton selection and grouping", () => {
      const handleRadio = vi.fn();
      render(<RadioButton name="gender" value="female" checked={false} onChange={handleRadio} />);
      const radio = screen.getByRole("radio");
      fireEvent.click(radio);
      expect(handleRadio).toHaveBeenCalledWith("female");
    });
  });

  describe("ToggleSwitch", () => {
    it("toggles switch value and respects disabled state", () => {
      const handleToggle = vi.fn();
      const { rerender } = render(
        <ToggleSwitch checked={false} onChange={handleToggle} data-testid="switch" />,
      );
      fireEvent.click(screen.getByTestId("switch"));
      expect(handleToggle).toHaveBeenCalledWith(true);

      rerender(
        <ToggleSwitch checked={false} disabled onChange={handleToggle} data-testid="switch" />,
      );
      fireEvent.click(screen.getByTestId("switch"));
      expect(handleToggle).toHaveBeenCalledTimes(1);

      const handleClick = vi.fn();
      rerender(
        <ToggleSwitch
          checked={true}
          onChange={handleToggle}
          onClick={handleClick}
          data-testid="switch"
        />,
      );
      fireEvent.click(screen.getByTestId("switch"));
      expect(handleToggle).toHaveBeenCalledWith(false);
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe("Select & MultiSelect", () => {
    it("selects options in Select dropdown", () => {
      const handleChange = vi.fn();
      render(
        <Select
          options={[
            { label: "Alpha", value: "a" },
            { label: "Beta", value: "b" },
          ]}
          value="a"
          onChange={handleChange}
          aria-label="Greek Letters"
        />,
      );
      const select = screen.getByLabelText("Greek Letters");
      fireEvent.change(select, { target: { value: "b" } });
      expect(handleChange).toHaveBeenCalledWith("b");
    });

    it("supports string array options and optionLabel/optionValue in Select", () => {
      render(
        <>
          <Select
            options={["Red", "Green", "Blue"]}
            placeholder="Choose color"
            aria-label="Colors"
          />
          <Select
            options={[{ id: "101", title: "Admin" }, { label: "LabelOnly" }]}
            optionLabel="title"
            optionValue="id"
            aria-label="Roles"
          />
        </>,
      );
      expect(screen.getByText("Red")).toBeDefined();
      expect(screen.getByText("Admin")).toBeDefined();
      expect(screen.getByText("Choose color")).toBeDefined();
    });

    it("handles multiple selection and placeholder in MultiSelect", () => {
      const handleChange = vi.fn();
      render(
        <MultiSelect
          options={[
            { label: "Apple", value: "apple" },
            { label: "Banana", value: "banana" },
            { label: "Cherry", value: "cherry" },
            { label: "OnlyLabel" },
          ]}
          value={["apple"]}
          onChange={handleChange}
          placeholder="Pick fruits"
          aria-label="Fruit Selector"
        />,
      );
      const combobox = screen.getByRole("combobox", { name: "Fruit Selector" });
      expect(combobox).toBeDefined();
      expect(screen.getByText("Apple")).toBeDefined();

      fireEvent.click(combobox);
      const listbox = screen.getByRole("listbox");
      expect(listbox).toBeDefined();

      const options = screen.getAllByRole("option");
      expect(options).toHaveLength(4);
      expect(options[0].getAttribute("aria-selected")).toBe("true");
      expect(options[1].getAttribute("aria-selected")).toBe("false");

      fireEvent.click(options[1]);
      expect(handleChange).toHaveBeenCalledWith(["apple", "banana"]);
    });

    it("supports string array options and custom option mapping in MultiSelect", () => {
      render(
        <MultiSelect
          options={[
            { name: "Dog", code: "D" },
            { name: "Cat", code: "C" },
          ]}
          optionLabel="name"
          optionValue="code"
          aria-label="Animals"
        />,
      );
      fireEvent.click(screen.getByRole("combobox", { name: "Animals" }));
      expect(screen.getByText("Dog")).toBeDefined();
    });
  });

  describe("FloatLabel, Slider, Rating, Knob", () => {
    it("renders FloatLabel container", () => {
      render(
        <FloatLabel className="my-float">
          <InputText id="username" />
          <label htmlFor="username">Username</label>
        </FloatLabel>,
      );
      expect(screen.getByText("Username")).toBeDefined();
    });

    it("handles Slider value changes and respects disabled state", () => {
      const handleChange = vi.fn();
      const { rerender } = render(<Slider value={25} min={0} max={100} onChange={handleChange} />);
      const slider = screen.getByRole("slider");
      fireEvent.change(slider, { target: { value: "60" } });
      expect(handleChange).toHaveBeenCalledWith(60);

      fireEvent.keyDown(slider, { key: "Home" });
      expect(handleChange).toHaveBeenCalledWith(0);

      fireEvent.keyDown(slider, { key: "End" });
      expect(handleChange).toHaveBeenCalledWith(100);

      rerender(<Slider value={25} min={0} max={100} disabled onChange={handleChange} />);
      fireEvent.keyDown(screen.getByRole("slider"), { key: "Home" });
      expect(handleChange).toHaveBeenCalledTimes(3);
    });

    it("handles Rating selection and keyboard navigation", () => {
      const handleChange = vi.fn();
      const { container } = render(<Rating value={3} stars={5} onChange={handleChange} />);
      const stars = container.querySelectorAll(".hf-rating-item");
      expect(stars.length).toBe(5);

      // Click star 5
      fireEvent.click(stars[4]);
      expect(handleChange).toHaveBeenCalledWith(5);

      // Arrow and Home/End keys on slider container
      const slider = screen.getByRole("slider");
      fireEvent.keyDown(slider, { key: "ArrowRight" });
      expect(handleChange).toHaveBeenCalledWith(4);

      fireEvent.keyDown(slider, { key: "ArrowLeft" });
      expect(handleChange).toHaveBeenCalledWith(2);

      fireEvent.keyDown(slider, { key: "Home" });
      expect(handleChange).toHaveBeenCalledWith(0);

      fireEvent.keyDown(slider, { key: "End" });
      expect(handleChange).toHaveBeenCalledWith(5);
    });

    it("renders Knob with value and properties", () => {
      render(<Knob value={75} min={0} max={100} size={120} strokeWidth={8} />);
      expect(screen.getByText("75")).toBeDefined();
    });
  });
});
