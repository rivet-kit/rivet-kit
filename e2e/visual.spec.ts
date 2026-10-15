import { test, expect } from "@playwright/test";

test.describe("Visual Regression Tests", () => {
  test.beforeEach(async ({ page }) => {
    // Ensure clean state
    await page.goto("/");
  });

  test("Buttons fixture - desktop dark and light modes", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.click('[data-testid="nav-buttons"]');
    await expect(page.locator("#fixture-buttons")).toBeVisible();

    // Dark mode snapshot
    await expect(page).toHaveScreenshot("buttons-desktop-dark.png");

    // Switch to light mode
    await page.click('[data-testid="theme-toggle"]');
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page).toHaveScreenshot("buttons-desktop-light.png");
  });

  test("Buttons fixture - mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('[data-testid="nav-buttons"]');
    await expect(page.locator("#fixture-buttons")).toBeVisible();

    await expect(page).toHaveScreenshot("buttons-mobile-dark.png");
  });

  test("Forms fixture - desktop dark and light modes", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.click('[data-testid="nav-forms"]');
    await expect(page.locator("#fixture-forms")).toBeVisible();

    await expect(page).toHaveScreenshot("forms-desktop-dark.png");

    // Switch to light mode
    await page.click('[data-testid="theme-toggle"]');
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page).toHaveScreenshot("forms-desktop-light.png");
  });

  test("Overlays fixture - dialog opened and modal state", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.click('[data-testid="nav-overlays"]');
    await expect(page.locator("#fixture-overlays")).toBeVisible();

    await expect(page).toHaveScreenshot("overlays-default.png");

    // Open dialog
    await page.click('[data-testid="open-dialog-btn"]');
    await expect(page.locator('[role="dialog"]')).toBeVisible();

    await expect(page).toHaveScreenshot("overlays-dialog-open.png");
  });

  test("Complex fixture - DataTable, Tabs, and Accordion interactions", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.click('[data-testid="nav-complex"]');
    await expect(page.locator("#fixture-complex")).toBeVisible();

    await expect(page).toHaveScreenshot("complex-desktop-dark.png");

    // Switch Tab to Specifications
    await page.click('button[role="tab"]:has-text("Specifications")');
    await expect(page.locator('text="Technical specifications."')).toBeVisible();

    await expect(page).toHaveScreenshot("complex-tab-switched.png");
  });
});
