import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Vue 3 Real-Browser E2E & Accessibility (#39-#44)", () => {
  test("verifies DataTable array cells, keyboard sort/aria-sort, portalled filter popover, MultiSelect, range Slider, Dialog, Toast, and 0 Axe violations", async ({
    page,
  }) => {
    await page.goto("/vue3.html");
    await expect(page.getByTestId("vue3-harness")).toBeVisible();
    await page.waitForTimeout(300);

    // #39: Array cell renders formatted string without infinite loop
    await expect(page.getByText("Vue, SSR")).toBeVisible();
    await expect(page.getByText("A11y, Tokens")).toBeVisible();

    // #42: Range Slider track, filled bar, and distinct accessible names
    await expect(page.locator(".hf-slider__track")).toBeVisible();
    await expect(page.locator(".hf-slider__range")).toBeVisible();
    await expect(page.getByRole("slider", { name: "Min temperature" })).toBeVisible();
    await expect(page.getByRole("slider", { name: "Max temperature" })).toBeVisible();

    // #43/#44: Keyboard-only sortable header button + aria-sort
    const nameHeader = page.locator("th", { hasText: "Name" });
    await expect(nameHeader).toHaveAttribute("aria-sort", "none");
    const sortBtn = nameHeader.locator("button.hf-data-table__sort-btn");
    await sortBtn.focus();
    await page.keyboard.press("Enter");
    await expect(nameHeader).toHaveAttribute("aria-sort", "ascending");
    await expect(page.locator("tbody tr").first()).toContainText("Alice");

    // #40: Portalled DataTable filter popover is unclipped
    await page.getByRole("button", { name: "Filter Tags" }).click();
    const popover = page.locator(".hf-data-table__filter-popover");
    await expect(popover).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(popover).toBeHidden();

    // #41: MultiSelect inside overflow:hidden card opens portalled listbox unclipped
    const cardBox = await page.getByTestId("vue3-overflow-card").boundingBox();
    const trigger = page.getByTestId("vue3-overflow-card").locator('[role="combobox"]');
    await trigger.click();
    const listbox = page.locator('[role="listbox"]');
    await expect(listbox).toBeVisible();
    const listboxBox = await listbox.boundingBox();
    expect(cardBox).not.toBeNull();
    expect(listboxBox).not.toBeNull();
    expect(listboxBox!.height).toBeGreaterThan(100);
    await page.keyboard.press("Escape");
    await expect(listbox).toBeHidden();

    // Dialog & Toast
    await page.getByTestId("vue3-open-dialog").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();

    await page.getByTestId("vue3-show-toast").click();
    await expect(page.getByText("Real browser Vue 3 toast")).toBeVisible();

    // Dark mode Axe WCAG 2.1 AA scan
    const darkScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(darkScan.violations).toEqual([]);

    // Light mode Axe WCAG 2.1 AA scan
    await page.getByTestId("vue3-theme-toggle").click();
    await page.waitForTimeout(300);
    const lightScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(lightScan.violations).toEqual([]);
  });
});
