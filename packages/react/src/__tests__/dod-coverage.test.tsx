import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Column, DataTable, MultiSelect } from "../index";

describe("React DoD Coverage (Column, DataTable, MultiSelect)", () => {
  it("renders standalone Column as null without throwing", () => {
    const { container } = render(<Column field="name" header="Name" />);
    expect(container.innerHTML).toBe("");
  });

  it("wires DataTable onFilter, teleport={false}, empty render fn, and controlled sort", () => {
    const onFilter = vi.fn();
    const onSort = vi.fn();
    const { container, rerender } = render(
      <DataTable
        value={[]}
        empty={() => <span data-testid="empty-fn">Custom Empty</span>}
        tableStyle={{ minWidth: "400px" }}
        teleport={false}
        sortField="name"
        sortOrder={1}
        onSort={onSort}
        onFilter={onFilter}
      >
        <Column
          field="name"
          header="Name"
          sortable
          filter={({ filterCallback, closeMenu }) => (
            <div>
              <button type="button" onClick={() => filterCallback("alice")}>
                Apply Filter
              </button>
              <button type="button" onClick={closeMenu}>
                Close Filter
              </button>
            </div>
          )}
        />
      </DataTable>,
    );

    expect(screen.getByTestId("empty-fn")).toBeTruthy();

    // Click sortable button in controlled mode
    fireEvent.click(container.querySelector(".hf-data-table__sort-btn") as HTMLElement);
    expect(onSort).toHaveBeenCalledWith({ sortField: "name", sortOrder: -1 });

    // Open inline (teleport={false}) filter popover and invoke filterCallback + closeMenu
    fireEvent.click(screen.getByRole("button", { name: "Filter Name" }));
    fireEvent.click(screen.getByRole("button", { name: "Apply Filter" }));
    expect(onFilter).toHaveBeenCalledWith({ field: "name", value: "alice" });
    fireEvent.click(screen.getByRole("button", { name: "Close Filter" }));
    expect(screen.queryByRole("button", { name: "Apply Filter" })).toBeNull();

    // Row class string + loading state
    rerender(
      <DataTable value={[{ id: 1, name: "Alice" }]} rowClass="custom-row" loading={false}>
        <Column field="name" header="Name" />
      </DataTable>,
    );
    expect(container.querySelector("tr.custom-row")).not.toBeNull();
  });

  it("exercises MultiSelect filter keyboard nav, Tab close, and empty options", () => {
    const onChange = vi.fn();
    const { container } = render(
      <MultiSelect
        options={[
          { label: "Alpha", value: "a" },
          { label: "Beta", value: "b" },
        ]}
        value={[]}
        filter
        teleport={false}
        onChange={onChange}
      />,
    );

    const trigger = container.querySelector('[role="combobox"]') as HTMLElement;
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const search = container.querySelector('input[role="searchbox"]') as HTMLInputElement;
    expect(search).not.toBeNull();

    // Filter to zero matches -> empty state
    fireEvent.change(search, { target: { value: "zzz" } });
    expect(container.querySelector(".hf-multiselect__empty")).not.toBeNull();

    // Clear filter and select via Enter inside searchbox
    fireEvent.change(search, { target: { value: "Beta" } });
    fireEvent.keyDown(search, { key: "ArrowDown" });
    fireEvent.keyDown(search, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(["b"]);

    // Tab closes panel
    fireEvent.keyDown(search, { key: "Tab" });
    expect(container.querySelector('[role="listbox"]')).toBeNull();
  });
});
