import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["json", { outputFile: "test-results/results.json" }],
    ["list"],
  ],
  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3001",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 10000,
    navigationTimeout: 30000,
    headless: process.env.HEADLESS === "true",
  },
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  projects:
    process.env.ALL_BROWSERS === "true"
      ? [
          {
            name: "setup",
            testMatch: /auth\.setup\.ts/,
          },
          {
            name: "setup-existing-user",
            testMatch: /auth-existing-user\.setup\.ts/,
          },
          {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
            testMatch: /unauthenticated-user\.spec\.ts/,
          },
          {
            name: "chromium-unauthenticated",
            use: { ...devices["Desktop Chrome"] },
            testMatch: /authentication-signup-signin\.spec\.ts/,
          },
          {
            name: "chromium-authenticated",
            use: {
              ...devices["Desktop Chrome"],
              storageState: "playwright/.auth/user.json",
            },
            dependencies: ["setup"],
            testMatch: /authentication-profile-menu\.spec\.ts/,
          },
          {
            name: "chromium-existing-user",
            use: {
              ...devices["Desktop Chrome"],
              storageState: "playwright/.auth/existing-user.json",
            },
            dependencies: ["setup-existing-user"],
            testMatch: /activities\.spec\.ts/,
          },
          {
            name: "firefox",
            use: { ...devices["Desktop Firefox"] },
            testMatch: /unauthenticated-user\.spec\.ts/,
          },
          {
            name: "firefox-unauthenticated",
            use: { ...devices["Desktop Firefox"] },
            testMatch: /authentication-signup-signin\.spec\.ts/,
          },
          {
            name: "firefox-authenticated",
            use: {
              ...devices["Desktop Firefox"],
              storageState: "playwright/.auth/user.json",
            },
            dependencies: ["setup"],
            testMatch: /authentication-profile-menu\.spec\.ts/,
          },
          {
            name: "firefox-existing-user",
            use: {
              ...devices["Desktop Firefox"],
              storageState: "playwright/.auth/existing-user.json",
            },
            dependencies: ["setup-existing-user"],
            testMatch: /activities\.spec\.ts/,
          },
          {
            name: "webkit",
            use: { ...devices["Desktop Safari"] },
            testMatch: /unauthenticated-user\.spec\.ts/,
          },
          {
            name: "webkit-unauthenticated",
            use: { ...devices["Desktop Safari"] },
            testMatch: /authentication-signup-signin\.spec\.ts/,
          },
          {
            name: "webkit-authenticated",
            use: {
              ...devices["Desktop Safari"],
              storageState: "playwright/.auth/user.json",
            },
            dependencies: ["setup"],
            testMatch: /authentication-profile-menu\.spec\.ts/,
          },
          {
            name: "webkit-existing-user",
            use: {
              ...devices["Desktop Safari"],
              storageState: "playwright/.auth/existing-user.json",
            },
            dependencies: ["setup-existing-user"],
            testMatch: /activities\.spec\.ts/,
          },
        ]
      : [
          {
            name: "setup",
            testMatch: /auth\.setup\.ts/,
          },
          {
            name: "setup-existing-user",
            testMatch: /auth-existing-user\.setup\.ts/,
          },
          {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
            testMatch: /unauthenticated-user\.spec\.ts/,
          },
          {
            name: "chromium-unauthenticated",
            use: { ...devices["Desktop Chrome"] },
            testMatch: /authentication-signup-signin\.spec\.ts/,
          },
          {
            name: "chromium-authenticated",
            use: {
              ...devices["Desktop Chrome"],
              storageState: "playwright/.auth/user.json",
            },
            dependencies: ["setup"],
            testMatch: /authentication-profile-menu\.spec\.ts/,
          },
          {
            name: "chromium-existing-user",
            use: {
              ...devices["Desktop Chrome"],
              storageState: "playwright/.auth/existing-user.json",
            },
            dependencies: ["setup-existing-user"],
            testMatch: /activities\.spec\.ts/,
          },
        ],
});
