// @ts-nocheck
import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import { mount } from "@vue/test-utils";
import {
  DataTable as ReactDataTable,
  Column as ReactColumn,
} from "../../packages/react/src/components/DataTable";
import VueDataTable from "../../packages/vue3/src/components/DataTable.vue";
import VueColumn from "../../packages/vue3/src/components/Column.vue";
import { h } from "vue";

describe("DataTable & Column Cross-Framework DOM Parity", () => {
  const data = [
    { id: 1, name: "Product A", meta: { code: "A1" }, tags: ["alpha", "beta"] },
    { id: 2, name: "Product B", meta: { code: "B2" }, tags: ["gamma"] },
  ];

  it("renders matching wrapper, table, sortable header button with aria-sort, array cells, and paginator", () => {
    const { container: rContainer } = render(
      <ReactDataTable value={data} stripedRows paginator rows={1}>
        <ReactColumn field="name" header="Product" sortable />
        <ReactColumn field="meta.code" header="Code" />
        <ReactColumn field="tags" header="Tags" />
      </ReactDataTable>,
    );

    const vWrapper = mount(VueDataTable, {
      props: { value: data, stripedRows: true, paginator: true, rows: 1 },
      slots: {
        default: () => [
          h(VueColumn, { field: "name", header: "Product", sortable: true }),
          h(VueColumn, { field: "meta.code", header: "Code" }),
          h(VueColumn, { field: "tags", header: "Tags" }),
        ],
      },
    });

    const rWrap = rContainer.firstElementChild as HTMLElement;
    const vWrap = vWrapper.element as HTMLElement;

    expect(rWrap.className).toContain("hf-data-table-wrap");
    expect(vWrap.className).toContain("hf-data-table-wrap");

    const rTable = rWrap.querySelector("table")!;
    const vTable = vWrap.querySelector("table")!;
    expect(rTable.className).toContain("hf-data-table--striped");
    expect(vTable.className).toContain("hf-data-table--striped");

    const rSortableTh = rWrap.querySelector("th.hf-data-table__th--sortable");
    const vSortableTh = vWrap.querySelector("th.hf-data-table__th--sortable");
    expect(rSortableTh).not.toBeNull();
    expect(vSortableTh).not.toBeNull();
    expect(rSortableTh!.getAttribute("aria-sort")).toBe("none");
    expect(vSortableTh!.getAttribute("aria-sort")).toBe("none");
    expect(rSortableTh!.querySelector("button.hf-data-table__sort-btn")).not.toBeNull();
    expect(vSortableTh!.querySelector("button.hf-data-table__sort-btn")).not.toBeNull();

    const rThs = Array.from(rWrap.querySelectorAll("th")).map((t) => t.textContent?.trim());
    const vThs = Array.from(vWrap.querySelectorAll("th")).map((t) => t.textContent?.trim());
    expect(rThs).toEqual(vThs);

    const rTds = Array.from(rWrap.querySelectorAll("tbody td")).map((t) => t.textContent?.trim());
    const vTds = Array.from(vWrap.querySelectorAll("tbody td")).map((t) => t.textContent?.trim());
    expect(rTds).toEqual(["Product A", "A1", "alpha, beta"]);
    expect(vTds).toEqual(rTds);

    expect(rWrap.querySelector(".hf-paginator")).not.toBeNull();
    expect(vWrap.querySelector(".hf-paginator")).not.toBeNull();
  });
});
