// @ts-check
const { defineConfig, devices } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const LOCAL_PORTFOLIO_DIR = path.resolve(
  process.env.PORTFOLIO_DIR || path.join(__dirname, "..", "patiphon-portfolio")
);
const USE_LOCAL_SERVER = !process.env.BASE_URL && fs.existsSync(LOCAL_PORTFOLIO_DIR);
const BASE_URL = process.env.BASE_URL || (USE_LOCAL_SERVER ? "http://127.0.0.1:4173" : "https://patiphon-portfolio.vercel.app");

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4,
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  ...(USE_LOCAL_SERVER
    ? {
        webServer: {
          command: "node scripts/serve-static.js",
          url: "http://127.0.0.1:4173",
          reuseExistingServer: !process.env.CI,
          timeout: 15_000,
        },
      }
    : {}),
  projects: [
    {
      name: "chromium-desktop",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 5"] },
    },
  ],
});
