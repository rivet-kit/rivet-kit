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

      // Out of bounds
      changePage(99, 5);
      expect(first.value).toBe(4);
    });
  });
});
