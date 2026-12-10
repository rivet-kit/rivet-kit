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

  it("sorts data via keyboard-accessible header button, updates aria-sort, and resets page", () => {
    const onPageChange = vi.fn();
    render(
      <DataTable value={rows} paginator rows={1} onPageChange={onPageChange}>
        <Column field="name" header="Name" sortable />
      </DataTable>,
    );
    const sortBtn = screen.getByRole("button", { name: "Name" });
    const th = sortBtn.closest("th")!;
    expect(th.getAttribute("aria-sort")).toBe("none");

    // First click: asc (Mint)
    fireEvent.click(sortBtn);
    expect(th.getAttribute("aria-sort")).toBe("ascending");
    expect(onPageChange).toHaveBeenCalledWith({ first: 0, rows: 1, page: 0 });
    let cells = Array.from(document.querySelectorAll("tbody td")).map((c) => c.textContent);
    expect(cells).toEqual(["Mint"]);

    // Second click: desc (Sage)
    fireEvent.click(sortBtn);
    expect(th.getAttribute("aria-sort")).toBe("descending");
    cells = Array.from(document.querySelectorAll("tbody td")).map((c) => c.textContent);
    expect(cells).toEqual(["Sage"]);
  });

  it("formats array-valued fields and supports custom sortField and sortFunction", () => {
    const herbal = [
      { id: 1, name: "Lavender", tempLabel: "130-160", minTemp: 130, moods: ["relaxing"] },
      { id: 2, name: "Sage", tempLabel: "95-110", minTemp: 95, moods: ["focusing", "digestive"] },
    ];
    render(
      <DataTable value={herbal}>
        <Column field="tempLabel" sortField="minTemp" header="Temp" sortable />
        <Column
          field="moods"
          header="Moods"
          sortable
          sortFunction={(a, b) => a.moods.length - b.moods.length}
        />
      </DataTable>,
    );
    expect(screen.getByText("focusing, digestive")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Temp" }));
    const firstRowCells = Array.from(document.querySelectorAll("tbody tr:first-child td")).map(
      (c) => c.textContent,
    );
    expect(firstRowCells).toEqual(["95-110", "focusing, digestive"]);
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
        <Column field="name" header="Name" filter={<input data-testid="filter-input" />} />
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
