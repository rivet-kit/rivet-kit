import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Data Controls Production Readiness (#40, #41, #42, #43)", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/?fixture=data-controls");
    await expect(page.locator("#fixture-data-controls")).toBeVisible();
  });

  test("#40: 1-row DataTable filter popover with 10-option MultiSelect is unclipped and stays in viewport", async ({
    page,
  }) => {
    const filterBtn = page.getByRole("button", { name: "Filter Filter" });
    await filterBtn.click();

    const popover = page.locator(".hf-data-table__filter-popover");
    await expect(popover).toBeVisible();

    const msCombo = popover.getByRole("combobox", { name: "Filter options" });
    await msCombo.click();

    const options = page.locator('[role="listbox"] [role="option"]');
    await expect(options).toHaveCount(10);

    const viewport = page.viewportSize()!;
    const listboxBox = await page.locator('[role="listbox"]').boundingBox();
    expect(listboxBox).not.toBeNull();
    expect(listboxBox!.x).toBeGreaterThanOrEqual(0);
    expect(listboxBox!.y).toBeGreaterThanOrEqual(0);
    expect(listboxBox!.x + listboxBox!.width).toBeLessThanOrEqual(viewport.width);
    expect(listboxBox!.y + listboxBox!.height).toBeLessThanOrEqual(viewport.height);

    // First Escape closes MultiSelect while keeping filter popover open
    await page.keyboard.press("Escape");
    await expect(page.locator('[role="listbox"]')).toHaveCount(0);
    await expect(popover).toBeVisible();

    // Second Escape closes filter popover and restores focus to trigger
    await page.keyboard.press("Escape");
    await expect(popover).toHaveCount(0);
    await expect(filterBtn).toBeFocused();
  });

  test("#41: MultiSelect inside overflow:hidden card is unclipped, supports keyboard nav, outside click, and passes axe", async ({
    page,
  }) => {
    const card = page.getByTestId("clipping-card");
    const cardBox = await card.boundingBox();
    const combo = card.getByRole("combobox", { name: "Clipped card multiselect" });

    await combo.focus();
    await page.keyboard.press("ArrowDown");

    const listbox = page.locator('[role="listbox"]');
    await expect(listbox).toBeVisible();
    const listBoxRect = await listbox.boundingBox();
    expect(listBoxRect).not.toBeNull();
    expect(listBoxRect!.height).toBeGreaterThan(cardBox!.height);

    // Move down 3, toggle with Space, Escape returns focus to trigger
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Space");
    await expect(card).toContainText("Option 4");

    const axeScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axeScan.violations).toEqual([]);

    await page.keyboard.press("Escape");
    await expect(listbox).toHaveCount(0);
    await expect(combo).toBeFocused();

    // Outside click closes panel
    await combo.click();
    await expect(listbox).toBeVisible();
    await page.locator("h2").click();
    await expect(listbox).toHaveCount(0);
  });

  test("#42: Range Slider renders visible rail and filled range bar in dark and light themes with distinct accessible names", async ({
    page,
  }) => {
    const wrap = page.getByTestId("range-slider-wrap");
    const track = wrap.locator(".hf-slider__track");
    const rangeBar = wrap.locator(".hf-slider__range");
    await expect(track).toBeVisible();
    await expect(rangeBar).toBeVisible();

    const trackBox = await track.boundingBox();
    const rangeBox = await rangeBar.boundingBox();
    expect(trackBox!.width).toBeGreaterThan(200);
    expect(rangeBox!.width).toBeGreaterThan(trackBox!.width * 0.4);
    expect(rangeBox!.width).toBeLessThan(trackBox!.width * 0.6);

    const minSlider = wrap.getByRole("slider", { name: "Minimum temperature" });
    const maxSlider = wrap.getByRole("slider", { name: "Maximum temperature" });
    await expect(minSlider).toHaveAttribute("aria-valuetext", "140 °C");
    await expect(maxSlider).toHaveAttribute("aria-valuetext", "215 °C");

    // Change minimum thumb and confirm filled range shrinks
    await minSlider.fill("180");
    const updatedBox = await rangeBar.boundingBox();
    expect(updatedBox!.width).toBeLessThan(rangeBox!.width);

    // Switch to light mode and confirm track & range stay visible
    await page.click('[data-testid="theme-toggle"]');
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(track).toBeVisible();
    await expect(rangeBar).toBeVisible();
  });

  test("#43: Sortable DataTable headers work via keyboard only, expose aria-sort, and pass axe", async ({
    page,
  }) => {
    const wrap = page.getByTestId("sortable-table-wrap");
    const nameSortBtn = wrap.getByRole("button", { name: "Name" });
    const nameTh = wrap.locator("thead th").first();

    await expect(nameTh).toHaveAttribute("aria-sort", "none");
    await nameSortBtn.focus();
    await page.keyboard.press("Enter");
    await expect(nameTh).toHaveAttribute("aria-sort", "ascending");
    await expect(wrap.locator("tbody tr").first().locator("td").first()).toHaveText("Item 2");

    await page.keyboard.press("Space");
    await expect(nameTh).toHaveAttribute("aria-sort", "descending");
    await expect(wrap.locator("tbody tr").first().locator("td").first()).toHaveText("Item 10");

    const axeScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axeScan.violations).toEqual([]);
  });
});
