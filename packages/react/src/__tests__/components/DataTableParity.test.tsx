import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { DataTable, Column } from "../../components/DataTable";

describe("React DataTable Extended Features", () => {
  const rows = [
    { id: 1, name: "Sage", meta: { region: "EU" } },
    { id: 2, name: "Mint", meta: { region: "US" } },
  ];

  it("resolves nested dotted field paths in cells", () => {
    render(
      <DataTable value={rows}>
        <Column field="name" header="Name" />
        <Column field="meta.region" header="Region" />
      </DataTable>,
    );
    expect(screen.getByText("EU")).toBeDefined();
    expect(screen.getByText("US")).toBeDefined();
  });

  it("applies rowClass and emits onRowClick", () => {
    const handleRowClick = vi.fn();
    render(
      <DataTable
        value={rows}
        rowClass={(row) => (row.id === 2 ? "row-mint" : undefined)}
        onRowClick={handleRowClick}
      >
        <Column field="name" header="Name" />
      </DataTable>,
    );
    const rowEls = document.querySelectorAll("tbody tr");
    expect(rowEls[1].classList.contains("row-mint")).toBe(true);

    fireEvent.click(rowEls[0]);
    expect(handleRowClick).toHaveBeenCalledWith(rows[0]);
  });

  it("sorts data on column header click and toggles sort order", () => {
    render(
      <DataTable value={rows}>
        <Column field="name" header="Name" sortable />
      </DataTable>,
    );
    const th = screen.getByText("Name").closest("th")!;
    // Initial: Sage, Mint
    let cells = Array.from(document.querySelectorAll("tbody td")).map((c) => c.textContent);
    expect(cells).toEqual(["Sage", "Mint"]);

    // First click: asc (Mint, Sage)
    fireEvent.click(th);
    cells = Array.from(document.querySelectorAll("tbody td")).map((c) => c.textContent);
    expect(cells).toEqual(["Mint", "Sage"]);

    // Second click: desc (Sage, Mint)
    fireEvent.click(th);
    cells = Array.from(document.querySelectorAll("tbody td")).map((c) => c.textContent);
    expect(cells).toEqual(["Sage", "Mint"]);
  });

  it("renders loading indicator and suppresses empty row text", () => {
    render(
      <DataTable value={[]} loading>
        <Column field="name" header="Name" />
      </DataTable>,
    );
    const wrap = document.querySelector(".hf-data-table-wrap")!;
    expect(wrap.classList.contains("hf-data-table-wrap--loading")).toBe(true);
    expect(wrap.getAttribute("aria-busy")).toBe("true");
    expect(screen.queryByText("No records found")).toBeNull();
  });

  it("opens filter popover on filter trigger click and closes on Escape", () => {
    render(
      <DataTable value={rows}>
        <Column
          field="name"
          header="Name"
          filter={<input data-testid="filter-input" />}
        />
      </DataTable>,
    );
    const trigger = screen.getByLabelText("Filter Name");
    expect(screen.queryByTestId("filter-input")).toBeNull();

    fireEvent.click(trigger);
    expect(screen.getByTestId("filter-input")).toBeDefined();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByTestId("filter-input")).toBeNull();
  });
});
