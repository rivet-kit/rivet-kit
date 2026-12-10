import { describe, expect, it } from "vitest";
import {
  compareSortValues,
  formatCellValue,
  getNestedFieldValue,
  sortTableRows,
} from "../utils/dataTableUtils";

describe("dataTableUtils", () => {
  it("resolves flat, direct-dotted, nested, and missing paths safely", () => {
    const row = {
      name: "Lavender",
      "meta.flat": "direct",
      nested: { region: "EU", deep: { code: 42 } },
    };
    expect(getNestedFieldValue(row, "name")).toBe("Lavender");
    expect(getNestedFieldValue(row, "meta.flat")).toBe("direct");
    expect(getNestedFieldValue(row, "nested.region")).toBe("EU");
    expect(getNestedFieldValue(row, "nested.deep.code")).toBe(42);
    expect(getNestedFieldValue(row, "nested.missing.deep")).toBeUndefined();
    expect(getNestedFieldValue(row, undefined)).toBeUndefined();
    expect(getNestedFieldValue(null, "name")).toBeUndefined();
    expect(getNestedFieldValue("primitive", "name")).toBeUndefined();
  });

  it("formats scalar, nullish, object, and array values without mutating arrays", () => {
    const moods = ["relaxing", "focusing"];
    expect(formatCellValue(moods)).toBe("relaxing, focusing");
    expect(moods).toEqual(["relaxing", "focusing"]);
    expect(formatCellValue(["a", null, undefined, 2])).toBe("a, , , 2");
    expect(formatCellValue(null)).toBe("");
    expect(formatCellValue(undefined)).toBe("");
    expect(formatCellValue(0)).toBe("0");
    expect(formatCellValue({ label: "x" })).toBe("[object Object]");
  });

  it("compares numbers, dates, natural numeric strings, arrays, and nullish values (always last)", () => {
    expect(compareSortValues(null, undefined, 1)).toBe(0);
    expect(compareSortValues(null, "a", 1)).toBe(1);
    expect(compareSortValues(null, "a", -1)).toBe(1);
    expect(compareSortValues("a", null, 1)).toBe(-1);
    expect(compareSortValues("a", null, -1)).toBe(-1);

    expect(compareSortValues(2, 10, 1)).toBeLessThan(0);
    expect(compareSortValues(2, 10, -1)).toBeGreaterThan(0);

    expect(compareSortValues(new Date("2025-01-01"), new Date("2025-02-01"), 1)).toBeLessThan(0);
    expect(compareSortValues(new Date("2025-01-01"), new Date("2025-02-01"), -1)).toBeGreaterThan(
      0,
    );

    expect(compareSortValues("Item 2", "Item 10", 1, "en")).toBeLessThan(0);
    expect(compareSortValues("Item 2", "Item 10", 1, "en")).toBeLessThan(0);
    expect(compareSortValues("Item 2", "Item 10", -1, "de")).toBeGreaterThan(0);
    expect(compareSortValues(["beta"], ["alpha"], 1)).toBeGreaterThan(0);
    expect(compareSortValues("alpha", ["beta"], -1)).toBeGreaterThan(0);
    expect(compareSortValues(Number.NaN, 5, 1)).not.toBeNaN();
    expect(compareSortValues(5, Number.NaN, 1)).not.toBeNaN();
    expect(compareSortValues(new Date("2025-01-01"), "2025-01-01", 1)).toEqual(expect.any(Number));
  });

  it("sorts rows with sortField, sortFunction, sortValue, and zero/no-op guard", () => {
    const rows = [
      { id: 1, label: "Item 10", minTemp: 130, tags: ["c"] },
      { id: 2, label: "Item 2", minTemp: 95, tags: ["a", "b"] },
      { id: 3, label: "Item 3", minTemp: null as number | null, tags: [] as string[] },
    ];

    expect(sortTableRows(rows, { sortOrder: 0, sortField: "label" })).toBe(rows);
    expect(sortTableRows(rows, { sortOrder: 1 })).toBe(rows);

    expect(sortTableRows(rows, { sortField: "minTemp", sortOrder: 1 }).map((r) => r.id)).toEqual([
      2, 1, 3,
    ]);
    expect(sortTableRows(rows, { sortField: "minTemp", sortOrder: -1 }).map((r) => r.id)).toEqual([
      1, 2, 3,
    ]);

    expect(
      sortTableRows(rows, {
        sortOrder: 1,
        sortFunction: (a, b) => a.tags.length - b.tags.length,
      }).map((r) => r.id),
    ).toEqual([3, 1, 2]);

    expect(
      sortTableRows(rows, {
        sortOrder: -1,
        sortValue: (r) => r.tags.length,
      }).map((r) => r.id),
    ).toEqual([2, 1, 3]);
  });
});
