import { describe, it, expect, afterEach } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { createCommentVNode, Fragment, h, type VNode } from "vue";
import DataTable from "../../components/DataTable.vue";
import Column from "../../components/Column.vue";

const rows = [
  { id: 1, name: "Sage", meta: { region: "EU" } },
  { id: 2, name: "Mint", meta: null },
];

const mounted: VueWrapper[] = [];
const table = (
  props: Record<string, unknown>,
  columns: () => VNode[],
  extra: Record<string, () => unknown> = {},
) => {
  const w = mount(DataTable, {
    props,
    slots: { default: columns, ...extra },
    attachTo: document.body,
  });
  mounted.push(w);
  return w;
};

afterEach(() => {
  mounted.splice(0).forEach((w) => w.unmount());
});

const cells = (w: VueWrapper) =>
  w.findAll("tbody tr").map((tr) => tr.findAll("td").map((td) => td.text()));

describe("DataTable", () => {
  it("renders headers and cells from Column field paths, including nested ones", () => {
    const w = table({ value: rows }, () => [
      h(Column, { field: "name", header: "Name" }),
      h(Column, { field: "meta.region", header: "Region" }),
    ]);
    expect(w.findAll("th").map((th) => th.text())).toEqual(["Name", "Region"]);
    expect(cells(w)).toEqual([
      ["Sage", "EU"],
      ["Mint", ""],
    ]);
  });

  it("falls back to the field, then a numbered title, for headers", () => {
    const w = table({ value: [] }, () => [h(Column, { field: "name" }), h({ render: () => null })]);
    expect(w.findAll("th").map((th) => th.text())).toEqual(["name", "Column 2"]);
  });

  it("renders an empty cell for a column without field or body", () => {
    const w = table({ value: [rows[0]] }, () => [h({ render: () => null })]);
    expect(cells(w)).toEqual([[""]]);
  });

  it("renders a Column #body slot with the row, index and column props", () => {
    const w = table({ value: rows }, () => [
      h(
        Column,
        { header: "Label" },
        {
          body: ({ data, index }: { data: { name: string }; index: number }) =>
            `${index}:${data.name}`,
        },
      ),
    ]);
    expect(cells(w)).toEqual([["0:Sage"], ["1:Mint"]]);
  });

  it("unwraps v-for columns (Fragment vnodes) and skips comment nodes", () => {
    const w = table({ value: [rows[0]] }, () => [
      h(Fragment, [
        h(Column, { field: "id", header: "ID" }),
        h(Column, { field: "name", header: "Name" }),
      ]),
      createCommentVNode("v-if"),
    ]);
    expect(w.findAll("th").map((th) => th.text())).toEqual(["ID", "Name"]);
    expect(cells(w)).toEqual([["1", "Sage"]]);
  });

  it("unwraps nested arrays of columns", () => {
    const w = table({ value: [rows[0]] }, () => [
      [h(Column, { field: "id", header: "ID" }), null] as unknown as VNode,
    ]);
    expect(w.findAll("th").map((th) => th.text())).toEqual(["ID"]);
  });

  it("omits the header row when there are no columns", () => {
    expect(
      table({ value: rows }, () => [])
        .find("thead")
        .exists(),
    ).toBe(false);
  });

  it("applies striping and per-row classes and emits row-click", async () => {
    const w = table(
      {
        value: rows,
        stripedRows: true,
        rowClass: (row: { id: number }) => (row.id === 2 ? "is-mint" : undefined),
      },
      () => [h(Column, { field: "name" })],
    );
    expect(w.find("table").classes()).toContain("hf-data-table--striped");
    const trs = w.findAll("tbody tr");
    expect(trs[1].classes()).toContain("is-mint");
    await trs[0].trigger("click");
    expect(w.emitted("row-click")).toEqual([[rows[0]]]);
  });

  describe("empty and loading states", () => {
    it("renders the caller's #empty slot when there are no rows", () => {
      const w = table({ value: [] }, () => [h(Column, { field: "name" })], {
        empty: () => "Nothing yet",
      });
      expect(w.find(".hf-data-table__empty-row").text()).toBe("Nothing yet");
    });

    it("falls back to a generic message without an #empty slot", () => {
      const w = table({ value: [] }, () => [h(Column, { field: "name" })]);
      expect(w.find(".hf-data-table__empty-row").text()).toBe("No data");
    });

    it("shows no empty message and marks itself busy while loading", () => {
      const w = table({ value: [], loading: true }, () => [h(Column, { field: "name" })], {
        empty: () => "Nothing yet",
      });
      expect(w.find(".hf-data-table__empty-row").text()).toBe("");
      expect(w.attributes("aria-busy")).toBe("true");
      expect(w.classes()).toContain("hf-data-table-wrap--loading");
    });

    it("defaults to no rows when value is omitted", () => {
      const w = table({}, () => [h(Column, { field: "name" })]);
      expect(w.find(".hf-data-table__empty-row").exists()).toBe(true);
    });

    it("treats a null value as no rows", () => {
      const w = table({ value: null }, () => [h(Column, { field: "name" })]);
      expect(w.find(".hf-data-table__empty-row").exists()).toBe(true);
    });
  });

  describe("column filter popover", () => {
    const filterable = () =>
      table({ value: rows }, () => [
        h(
          Column,
          { field: "name", header: "Name" },
          { filter: () => h("input", { class: "name-filter" }) },
        ),
        h(
          Column,
          { field: "id", header: "ID", showFilterMenu: false },
          { filter: () => h("input") },
        ),
        h(
          Column,
          { field: "meta.region", header: "Region", showFilterMenu: "false" as unknown as boolean },
          { filter: () => h("input") },
        ),
      ]);

    it("adds a trigger only to columns that have a filter and have not opted out", () => {
      const w = filterable();
      expect(w.findAll(".hf-data-table__filter-trigger")).toHaveLength(1);
      expect(w.find(".hf-data-table__filter-trigger").attributes("aria-label")).toBe("Filter Name");
    });

    it("toggles the popover from its trigger", async () => {
      const w = filterable();
      const trigger = w.find(".hf-data-table__filter-trigger");
      await trigger.trigger("click");
      expect(w.find(".name-filter").exists()).toBe(true);
      expect(trigger.attributes("aria-expanded")).toBe("true");
      await trigger.trigger("click");
      expect(w.find(".name-filter").exists()).toBe(false);
    });

    it("stays open on clicks inside it and closes on outside clicks", async () => {
      const w = filterable();
      await w.find(".hf-data-table__filter-trigger").trigger("click");
      await w.find(".hf-data-table__filter-popover").trigger("click");
      expect(w.find(".name-filter").exists()).toBe(true);

      w.find("tbody td").element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await w.vm.$nextTick();
      expect(w.find(".name-filter").exists()).toBe(true);

      document.body.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await w.vm.$nextTick();
      expect(w.find(".name-filter").exists()).toBe(false);
    });

    it("closes on Escape and ignores other keys and idle clicks", async () => {
      const w = filterable();
      document.body.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await w.find(".hf-data-table__filter-trigger").trigger("click");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
      await w.vm.$nextTick();
      expect(w.find(".name-filter").exists()).toBe(true);
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      await w.vm.$nextTick();
      expect(w.find(".name-filter").exists()).toBe(false);
    });
  });
});

describe("Column (rendered standalone)", () => {
  it("renders its default and body slots in a cell", () => {
    const w = mount(Column, { props: { style: "width: 4px" }, slots: { default: "D", body: "B" } });
    expect(w.element.tagName).toBe("TD");
    expect(w.text()).toBe("DB");
    expect(w.attributes("style")).toContain("width: 4px");
  });

  it("renders an empty cell without slots", () => {
    expect(mount(Column).text()).toBe("");
  });
});
