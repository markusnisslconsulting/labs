import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./browser",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: 0,
  // The first load of the full Storybook is slow on a busy CI runner.
  timeout: process.env["CI"] ? 60_000 : 30_000,
  expect: { timeout: process.env["CI"] ? 20_000 : 5_000 },
  reporter: process.env["CI"] ? "line" : "list",
  use: {
    baseURL: "http://127.0.0.1:4414",
    trace: "off",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // CI installs WebKit only for its complete runs.
    ...(process.env["CI"] && process.env["COMPLETE"] !== "true"
      ? []
      : [
          {
            name: "webkit",
            testMatch:
              /(?:field-containment|brand-scope|guide-examples|appearance)\.spec\.ts/,
            use: { ...devices["Desktop Safari"] },
          },
        ]),
  ],
});
