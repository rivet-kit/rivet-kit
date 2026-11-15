// @ts-nocheck
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  updateSnapshots: "missing",
  use: {
    baseURL: "http://localhost:5180",
    trace: "on-first-retry",
  },
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.05,
      animations: "disabled",
    },
  },
  projects: [
    {
      name: "a11y",
      testMatch: /.*a11y\.spec\.ts/,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "visual",
      testMatch: /.*visual\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      name: "chromium",
      testIgnore: [/.*visual\.spec\.ts/, /.*a11y\.spec\.ts/],
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "npm run dev --workspace=@rivet-kit/test-harness -- --port 5180",
    url: "http://localhost:5180",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
