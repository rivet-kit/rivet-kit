import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

test.describe("Zero-Tailwind Blackbox Consumer Verification", () => {
  let htmlContent: string;

  test.beforeAll(() => {
    // Load ONLY dist/style.css to verify self-contained design tokens + component styles
    const coreCss = fs.readFileSync(path.resolve("packages/core/dist/style.css"), "utf-8");

    htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Rivet Kit Zero-Tailwind Blackbox Consumer</title>
  <style>
    ${coreCss}
  </style>
</head>
<body style="margin: 0; padding: 24px; font-family: var(--hf-font-sans, system-ui);">
  <div id="consumer-app">
    <button id="btn-primary" class="hf-btn rk-btn hf-btn--solid hf-btn--primary hf-btn--md">
      <span class="hf-btn__label">Primary Button</span>
    </button>

    <button id="btn-outlined" class="hf-btn rk-btn hf-btn--outlined hf-btn--secondary hf-btn--md">
      <span class="hf-btn__label">Outlined Button</span>
    </button>

    <button id="btn-ghost" class="hf-btn rk-btn hf-btn--ghost hf-btn--danger hf-btn--md">
      <span class="hf-btn__label">Ghost Button</span>
    </button>

    <span id="badge-warn" class="hf-badge rk-badge hf-badge--warn">Warning</span>

    <div id="card-sample" class="hf-card rk-card">
      <div class="hf-card__title">Card Title</div>
      <div class="hf-card__content">Card Body Text</div>
    </div>
  </div>
</body>
</html>`;
  });

  test("renders components with correct computed styles with zero external CSS frameworks", async ({
    page,
  }) => {
    await page.setContent(htmlContent);

    const primaryBtn = page.locator("#btn-primary");
    await expect(primaryBtn).toBeVisible();

    // Check primary solid button styling
    const primaryBgImage = await primaryBtn.evaluate(
      (el) => window.getComputedStyle(el).backgroundImage,
    );
    const primaryColor = await primaryBtn.evaluate((el) => window.getComputedStyle(el).color);
    const primaryCursor = await primaryBtn.evaluate((el) => window.getComputedStyle(el).cursor);

    // Primary gradient background is present
    expect(primaryBgImage).toContain("linear-gradient");
    expect(primaryColor).toBe("rgb(244, 255, 247)");
    expect(primaryCursor).toBe("pointer");

    // Check outlined button styling (tinted background, solid border)
    const outlinedBtn = page.locator("#btn-outlined");
    const outlinedBg = await outlinedBtn.evaluate(
      (el) => window.getComputedStyle(el).backgroundColor,
    );
    const outlinedBorder = await outlinedBtn.evaluate(
      (el) => window.getComputedStyle(el).borderStyle,
    );
    expect(outlinedBg).toBe("rgba(52, 211, 153, 0.12)");
    expect(outlinedBorder).toBe("solid");

    // Check ghost button styling (transparent background)
    const ghostBtn = page.locator("#btn-ghost");
    const ghostBg = await ghostBtn.evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(ghostBg).toBe("rgba(0, 0, 0, 0)");

    // Check badge styling
    const badge = page.locator("#badge-warn");
    await expect(badge).toBeVisible();
    const badgeBg = await badge.evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(badgeBg).not.toBe("rgba(0, 0, 0, 0)");

    // Check card styling
    const card = page.locator("#card-sample");
    await expect(card).toBeVisible();
    const cardRadius = await card.evaluate((el) => window.getComputedStyle(el).borderRadius);
    expect(cardRadius).not.toBe("0px");
  });

  test("adapts computed styles cleanly in dark mode", async ({ page }) => {
    await page.setContent(htmlContent);

    const card = page.locator("#card-sample");
    const lightBg = await card.evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(lightBg).toBe("rgb(255, 255, 255)");

    // Toggle dark mode class on html
    await page.evaluate(() => document.documentElement.classList.add("dark"));
    const darkClassBg = await card.evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(darkClassBg).toBe("rgb(17, 32, 22)");

    // Revert class and test data-theme="dark" attribute
    await page.evaluate(() => {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    });
    const darkAttrBg = await card.evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(darkAttrBg).toBe("rgb(17, 32, 22)");

    // Revert dark mode
    await page.evaluate(() => document.documentElement.removeAttribute("data-theme"));
  });

  test("supports keyboard focus navigation and focus ring", async ({ page }) => {
    await page.setContent(htmlContent);

    // Tab to primary button
    await page.keyboard.press("Tab");
    const isPrimaryFocused = await page
      .locator("#btn-primary")
      .evaluate((el) => document.activeElement === el);
    expect(isPrimaryFocused).toBe(true);

    // Tab to outlined button
    await page.keyboard.press("Tab");
    const isOutlinedFocused = await page
      .locator("#btn-outlined")
      .evaluate((el) => document.activeElement === el);
    expect(isOutlinedFocused).toBe(true);
  });
});
