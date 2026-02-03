import { test, expect } from "@playwright/test";

test.describe("Authentication - Profile & Menu", () => {
  test.describe("User profile", () => {
    test("should display user profile", async ({ page }) => {
      await test.step("Navigate to profile page", async () => {
        await page.goto("/profil");
      });

      await test.step("Verify page title is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: "Mon profil" }),
        ).toBeVisible();
      });

      await test.step("Verify user information is displayed", async () => {
        await expect(page.getByText(/@/)).toBeVisible();
      });
    });
  });

  test.describe("User menu", () => {
    test("should display authenticated user menu options", async ({ page }) => {
      await test.step("Navigate to homepage", async () => {
        await page.goto("/");
      });

      await test.step("Open user menu", async () => {
        await page.locator('header p[aria-haspopup="menu"]').click();
      });

      await test.step("Verify authenticated menu options are visible", async () => {
        await expect(page.getByText("Profil")).toBeVisible();
        await expect(page.getByText("Déconnection")).toBeVisible();
      });

      await test.step("Verify unauthenticated menu options are NOT visible", async () => {
        await expect(
          page.getByText("Connection", { exact: true }),
        ).not.toBeVisible();
        await expect(page.getByText("Inscription")).not.toBeVisible();
      });
    });
  });

  test.describe("Logout", () => {
    test("should logout user", async ({ page }) => {
      await test.step("Navigate to homepage", async () => {
        await page.goto("/");
      });

      await test.step("Open user menu", async () => {
        await page.locator('header p[aria-haspopup="menu"]').click();
      });

      await test.step("Click on logout", async () => {
        await page.getByText("Déconnection").click();
      });

      await test.step("Verify redirect to logout page", async () => {
        await page.waitForURL(/\/(logout|$)/);
      });

      await test.step("Verify user is logged out", async () => {
        await page.locator('header p[aria-haspopup="menu"]').click();
        await expect(page.getByText("Connection")).toBeVisible();
        await expect(page.getByText("Inscription")).toBeVisible();
      });
    });
  });
});
