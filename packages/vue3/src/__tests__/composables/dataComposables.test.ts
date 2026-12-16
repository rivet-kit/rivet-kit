import { describe, it, expect } from "vitest";
import { useSort } from "../../composables/useSort";
import { useFilter } from "../../composables/useFilter";
import { usePagination } from "../../composables/usePagination";

describe("DataTable composables (useSort, useFilter, usePagination)", () => {
  describe("useSort", () => {
    it("cycles through ascending, descending, and none", () => {
      const { sortField, sortOrder, toggleSort, sortData } = useSort();

      expect(sortField.value).toBeNull();
      expect(sortOrder.value).toBe(0);

      toggleSort("name");
      expect(sortField.value).toBe("name");
      expect(sortOrder.value).toBe(1);

      const items = [{ name: "Charlie" }, { name: "Alice" }, { name: "Bob" }];
      const asc = sortData(items);
      expect(asc.map((i) => i.name)).toEqual(["Alice", "Bob", "Charlie"]);

      toggleSort("name");
      expect(sortOrder.value).toBe(-1);
      const desc = sortData(items);
      expect(desc.map((i) => i.name)).toEqual(["Charlie", "Bob", "Alice"]);

      toggleSort("name");
      expect(sortOrder.value).toBe(0);
      expect(sortField.value).toBeNull();

      // Test toggle when sortOrder is 0 on the same field
      const inst = useSort("age", 0);
      inst.toggleSort("age");
      expect(inst.sortOrder.value).toBe(1);

      // Test numeric values, null comparisons, and equal non-string values
      const numericItems = [
        { id: 1, age: 30 },
        { id: 2, age: null },
        { id: 3, age: 10 },
        { id: 4, age: 30 },
        { id: 5, age: undefined },
      ];
      inst.toggleSort("age"); // -1 descending (nulls stay last)
      const descNumeric = inst.sortData(numericItems);
      expect(descNumeric.map((i) => i.id)).toEqual([1, 4, 3, 2, 5]);

      inst.toggleSort("age"); // 0 none
      expect(inst.sortData(numericItems)).toBe(numericItems);

      const ascNumeric = useSort("age", 1).sortData(numericItems);
      expect(ascNumeric.map((i) => i.id)).toEqual([3, 1, 4, 2, 5]);

      // Natural numeric string sort & custom sortFunction/sortValue
      const labelItems = [
        { label: "Item 10", tags: ["a", "b"] },
        { label: "Item 2", tags: ["a"] },
      ];
      expect(
        useSort("label", 1)
          .sortData(labelItems)
          .map((i) => i.label),
      ).toEqual(["Item 2", "Item 10"]);
      expect(
        useSort("tags", 1)
          .sortData(labelItems, { sortFunction: (a, b) => a.tags.length - b.tags.length })
          .map((i) => i.label),
      ).toEqual(["Item 2", "Item 10"]);

      // Both null
      const bothNull = [{ v: null }, { v: null }];
      expect(useSort("v", 1).sortData(bothNull)).toEqual(bothNull);

      // Unsorted when sortField is null OR sortOrder is 0 returns original reference
      expect(useSort(null, 1).sortData(items)).toBe(items);
      expect(useSort("name", 0).sortData(items)).toBe(items);
    });
  });

  describe("useFilter", () => {
    it("toggles and closes filter indices", () => {
      const { openFilterIndex, toggleFilter, closeFilter } = useFilter();

      expect(openFilterIndex.value).toBeNull();

      toggleFilter(2);
      expect(openFilterIndex.value).toBe(2);

      toggleFilter(2);
      expect(openFilterIndex.value).toBeNull();

      toggleFilter(1);
      expect(openFilterIndex.value).toBe(1);

      closeFilter();
      expect(openFilterIndex.value).toBeNull();
    });
  });

  describe("usePagination", () => {
    it("calculates pages and slices items properly", () => {
      const { first, page, pageCount, changePage, paginateData } = usePagination(0, 2);

      expect(page.value).toBe(0);
      expect(pageCount(5)).toBe(3);

      const items = [1, 2, 3, 4, 5];
      expect(paginateData(items)).toEqual([1, 2]);

      changePage(1, 5);
      expect(first.value).toBe(2);
      expect(page.value).toBe(1);
      expect(paginateData(items)).toEqual([3, 4]);

      changePage(2, 5);
      expect(first.value).toBe(4);
      expect(paginateData(items)).toEqual([5]);

      // Out of bounds: negative, exact maxPages (3), and large
      changePage(3, 5);
      expect(first.value).toBe(4);
      changePage(-1, 5);
      expect(first.value).toBe(4);
      changePage(99, 5);
      expect(first.value).toBe(4);

      // Navigating back to page 0 succeeds (kills newPage <= 0 mutant)
      changePage(0, 5);
      expect(first.value).toBe(0);
    });
  });
});
