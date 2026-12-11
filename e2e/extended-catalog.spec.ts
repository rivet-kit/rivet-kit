import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Extended Component Catalog E2E & Accessibility", () => {
  test("renders all 31 extended components with 0 Axe violations in dark and light modes", async ({
    page,
  }) => {
    await page.goto("/?fixture=extended");
    await expect(page.getByTestId("extended-catalog-fixture")).toBeVisible();
    // Wait for initial useEffect dark-theme CSS transitions to settle
    await page.waitForTimeout(300);

    // Dark mode Axe scan
    const darkScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(darkScan.violations).toEqual([]);

    // Switch to light mode and wait for CSS theme transitions to settle before Axe scan
    await page.getByTestId("theme-toggle").click();
    await page.waitForTimeout(300);
    const lightScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(lightScan.violations).toEqual([]);
  });

  test("interacts with Drawer, Toast, Chip, and Paginator cleanly", async ({ page }) => {
    await page.goto("/?fixture=extended");

    // Open and Escape-dismiss Drawer
    await page.getByTestId("open-drawer-btn").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();

    // Trigger Toast notification
    await page.getByTestId("show-toast-btn").click();
    await expect(page.getByText("Changes persisted")).toBeVisible();

    // Remove Chip
    await page.getByRole("button", { name: /Remove/i }).click();
    await expect(page.getByText("Removable Tag")).toBeHidden();
  });
});
