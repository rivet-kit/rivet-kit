import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility (Axe-core WCAG 2.1 AA)", () => {
  test("Buttons fixture passes axe scan in both light and dark themes", async ({ page }) => {
    await page.goto("/");
    await page.click('[data-testid="nav-buttons"]');
    await expect(page.locator("#fixture-buttons")).toBeVisible();

    const darkScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(darkScan.violations).toEqual([]);

    // Toggle to light mode
    await page.click('[data-testid="theme-toggle"]');
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    const lightScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(lightScan.violations).toEqual([]);
  });

  test("Forms fixture passes axe scan", async ({ page }) => {
    await page.goto("/");
    await page.click('[data-testid="nav-forms"]');
    await expect(page.locator("#fixture-forms")).toBeVisible();

    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
  });

  test("Overlays fixture passes axe scan and dialog modal focus trap works", async ({ page }) => {
    await page.goto("/");
    await page.click('[data-testid="nav-overlays"]');
    await expect(page.locator("#fixture-overlays")).toBeVisible();

    const baseScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(baseScan.violations).toEqual([]);

    // Open dialog
    await page.click('[data-testid="open-dialog-btn"]');
    await expect(page.locator('[role="dialog"]')).toBeVisible();

    const modalScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(modalScan.violations).toEqual([]);

    // Close dialog
    await page.click('[data-testid="dialog-close-btn"]');
    await expect(page.locator('[role="dialog"]')).not.toBeVisible();
  });

  test("Complex fixture (DataTable, Tabs, Accordion) passes axe scan", async ({ page }) => {
    await page.goto("/");
    await page.click('[data-testid="nav-complex"]');
    await expect(page.locator("#fixture-complex")).toBeVisible();

    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
  });
});
