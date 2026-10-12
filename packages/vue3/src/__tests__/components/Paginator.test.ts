import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import Paginator from "../../components/Paginator.vue";

const labels = { label: "Pages", prevLabel: "Previous", nextLabel: "Next" };

const pager = (props: { first?: number; rows?: number; totalRecords?: number }) =>
  mount(Paginator, { props: { ...labels, ...props } });

const pageButtons = (w: ReturnType<typeof pager>) => w.findAll(".hf-paginator__page");
const [prev, next] = [
  (w: ReturnType<typeof pager>) => w.find('[aria-label="Previous"]'),
  (w: ReturnType<typeof pager>) => w.find('[aria-label="Next"]'),
];

describe("Paginator", () => {
  it("renders a labelled nav with one button per page", () => {
    const w = pager({ rows: 20, totalRecords: 45 });
    expect(w.find("nav").attributes("aria-label")).toBe("Pages");
    expect(pageButtons(w).map((b) => b.text())).toEqual(["1", "2", "3"]);
  });

  it("marks the page containing `first` as current", () => {
    const w = pager({ first: 20, rows: 20, totalRecords: 45 });
    expect(pageButtons(w).map((b) => b.attributes("aria-current"))).toEqual([
      undefined,
      "page",
      undefined,
    ]);
    expect(pageButtons(w)[1].classes()).toContain("hf-paginator__page--active");
  });

  it("emits PrimeVue's page state when a page is chosen", async () => {
    const w = pager({ rows: 20, totalRecords: 45 });
    await pageButtons(w)[2].trigger("click");
    expect(w.emitted("page")).toEqual([[{ page: 2, first: 40, rows: 20, pageCount: 3 }]]);
  });

  it("does not emit when the current page is clicked", async () => {
    const w = pager({ rows: 20, totalRecords: 45 });
    await pageButtons(w)[0].trigger("click");
    expect(w.emitted("page")).toBeUndefined();
  });

  it("steps forward and back, disabling the steps at the ends", async () => {
    const first = pager({ first: 0, rows: 10, totalRecords: 25 });
    expect(prev(first).element.disabled).toBe(true);
    expect(next(first).element.disabled).toBe(false);
    await next(first).trigger("click");
    expect(first.emitted("page")?.[0]).toEqual([{ page: 1, first: 10, rows: 10, pageCount: 3 }]);

    const last = pager({ first: 20, rows: 10, totalRecords: 25 });
    expect(next(last).element.disabled).toBe(true);
    await prev(last).trigger("click");
    expect(last.emitted("page")?.[0]).toEqual([{ page: 1, first: 10, rows: 10, pageCount: 3 }]);
  });

  it("ignores step clicks past either end", async () => {
    const w = pager({ first: 0, rows: 10, totalRecords: 5 });
    prev(w).element.disabled = false;
    next(w).element.disabled = false;
    await prev(w).trigger("click");
    await next(w).trigger("click");
    expect(w.emitted("page")).toBeUndefined();
  });

  it("always shows at least one page and clamps an out-of-range `first`", () => {
    expect(pageButtons(pager({})).map((b) => b.text())).toEqual(["1"]);
    const w = pager({ first: 999, rows: 10, totalRecords: 30 });
    expect(pageButtons(w)[2].attributes("aria-current")).toBe("page");
  });

  it("treats a non-positive rows value as one row per page", () => {
    expect(pageButtons(pager({ rows: 0, totalRecords: 3 }))).toHaveLength(3);
  });
});
