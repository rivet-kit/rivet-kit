import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MultiSelect } from "../../components/MultiSelect";

describe("MultiSelect Component", () => {
  const options = [
    { label: "Option 1", value: "opt1" },
    { label: "Option 2", value: "opt2" },
    { label: "Option 3", value: "opt3" },
    { label: "Extra Option", value: "opt4" },
  ];

  it("renders with placeholder when no items selected", () => {
    render(<MultiSelect options={options} placeholder="Choose options" />);
    expect(screen.getByText("Choose options")).toBeDefined();
  });

  it("renders comma-separated selected labels", () => {
    render(<MultiSelect options={options} value={["opt1", "opt2"]} />);
    expect(screen.getByText("Option 1, Option 2")).toBeDefined();
  });

  it("renders chip display when display='chip'", () => {
    render(<MultiSelect options={options} value={["opt1"]} display="chip" />);
    expect(screen.getByText("Option 1")).toBeDefined();
  });

  it("opens dropdown panel on click and toggles item selection", () => {
    const handleChange = vi.fn();
    render(<MultiSelect options={options} value={["opt1"]} onChange={handleChange} />);

    const trigger = screen.getByRole("combobox");
    fireEvent.click(trigger);

    expect(screen.getByRole("listbox")).toBeDefined();
    const opt2 = screen.getByText("Option 2");
    fireEvent.click(opt2);

    expect(handleChange).toHaveBeenCalledWith(["opt1", "opt2"]);
  });

  it("unselects an already selected item", () => {
    const handleChange = vi.fn();
    render(<MultiSelect options={options} value={["opt1", "opt2"]} onChange={handleChange} />);

    fireEvent.click(screen.getByRole("combobox"));
    const opt1 = screen.getByText("Option 1");
    fireEvent.click(opt1);

    expect(handleChange).toHaveBeenCalledWith(["opt2"]);
  });

  it("supports filtering options and emptyFilterMessage", () => {
    render(<MultiSelect options={options} filter emptyFilterMessage="No items match" />);
    fireEvent.click(screen.getByRole("combobox"));

    const filterInput = screen.getByPlaceholderText("Search...");
    fireEvent.change(filterInput, { target: { value: "NonExistent" } });

    expect(screen.getByText("No items match")).toBeDefined();
  });

  it("supports keyboard navigation: Enter, Space, Escape, and ArrowDown", () => {
    const handleChange = vi.fn();
    render(<MultiSelect options={options} onChange={handleChange} />);

    const trigger = screen.getByRole("combobox");
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(screen.getByRole("listbox")).toBeDefined();

    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();

    fireEvent.keyDown(trigger, { key: " " });
    expect(screen.getByRole("listbox")).toBeDefined();

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
  });

  it("supports primitive options (string arrays)", () => {
    const stringOpts = ["Apple", "Banana", "Cherry"];
    const handleChange = vi.fn();
    render(<MultiSelect options={stringOpts} onChange={handleChange} />);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByText("Banana"));

    expect(handleChange).toHaveBeenCalledWith(["Banana"]);
  });

  it("does not open when disabled", () => {
    render(<MultiSelect options={options} disabled />);
    const trigger = screen.getByRole("combobox");
    fireEvent.click(trigger);
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("formats selectedItemsLabel when maxSelectedLabels exceeded", () => {
    render(
      <MultiSelect
        options={options}
        value={["opt1", "opt2", "opt3", "opt4"]}
        maxSelectedLabels={2}
        selectedItemsLabel="{0} items chosen"
      />,
    );
    expect(screen.getByText("4 items chosen")).toBeDefined();
  });

  it("supports showClear, outside-click close, and keyboard Arrow/Home/End/Escape focus return", () => {
    const handleChange = vi.fn();
    render(<MultiSelect options={options} value={["opt1"]} onChange={handleChange} showClear />);

    fireEvent.click(screen.getByLabelText("Clear selection"));
    expect(handleChange).toHaveBeenCalledWith([]);

    const trigger = screen.getByRole("combobox");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeDefined();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: "End" });
    fireEvent.keyDown(trigger, { key: "Home" });
    fireEvent.keyDown(trigger, { key: "e" });
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    expect(screen.getByRole("listbox")).toBeDefined();
    fireEvent.click(document.body);
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
