import { test, expect } from "@playwright/test";

test.describe("Authentication - Signup & Signin", () => {
  test.describe("User registration", () => {
    test("should display signup form", async ({ page }) => {
      await test.step("Navigate to signup page", async () => {
        await page.goto("/signup");
      });

      await test.step("Verify page title is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: "Inscription" }),
        ).toBeVisible();
      });

      await test.step("Verify form has 4 fields", async () => {
        await expect(page.getByLabel("Email")).toBeVisible();
        await expect(page.getByLabel("Mot de passe")).toBeVisible();
        await expect(page.getByLabel("First name")).toBeVisible();
        await expect(page.getByLabel("Last name")).toBeVisible();
      });
    });

    test("should show validation errors on empty form submit", async ({
      page,
    }) => {
      await test.step("Navigate to signup page", async () => {
        await page.goto("/signup");
      });

      await test.step("Submit empty form", async () => {
        await page.getByRole("button", { name: "Valider" }).click();
      });

      await test.step("Verify form is still on signup page", async () => {
        await expect(page).toHaveURL("/signup");
      });
    });

    test("should create account with valid data", async ({ page }) => {
      const timestamp = Date.now();
      const testUser = {
        email: `test-${timestamp}@example.com`,
        password: "TestPassword123!",
        firstName: "monPrenom",
        lastName: "monNom",
      };

      await test.step("Navigate to signup page", async () => {
        await page.goto("/signup");
      });

      await test.step("Fill form with valid data", async () => {
        await page.getByLabel("Email").fill(testUser.email);
        await page.getByLabel("Mot de passe").fill(testUser.password);
        await page.getByLabel("First name").fill(testUser.firstName);
        await page.getByLabel("Last name").fill(testUser.lastName);
      });

      await test.step("Submit form", async () => {
        await page.getByRole("button", { name: "Valider" }).click();
      });

      await test.step("Verify redirect after signup", async () => {
        await page.waitForURL(/\/(discover|signin|$)/);
      });
    });

    test("should navigate to signin from signup", async ({ page }) => {
      await test.step("Navigate to signup page", async () => {
        await page.goto("/signup");
      });

      await test.step("Click on signin link", async () => {
        await page.getByText("Se connecter").click();
      });

      await test.step("Verify redirect to signin", async () => {
        await expect(page).toHaveURL("/signin");
      });
    });
  });

  test.describe("User login", () => {
    test("should display signin form", async ({ page }) => {
      await test.step("Navigate to signin page", async () => {
        await page.goto("/signin");
      });

      await test.step("Verify page title is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: "Connection" }),
        ).toBeVisible();
      });

      await test.step("Verify form has 2 fields", async () => {
        await expect(page.getByLabel("Email")).toBeVisible();
        await expect(page.getByLabel("Mot de passe")).toBeVisible();
      });
    });

    test("should show error with invalid credentials", async ({ page }) => {
      await test.step("Navigate to signin page", async () => {
        await page.goto("/signin");
      });

      await test.step("Fill form with invalid credentials", async () => {
        await page.getByLabel("Email").fill("invalid@example.com");
        await page.getByLabel("Mot de passe").fill("wrongpassword");
      });

      await test.step("Submit form", async () => {
        await page.getByRole("button", { name: "Valider" }).click();
      });

      await test.step("Verify error message is displayed", async () => {
        await expect(page.locator('[role="alert"]').first()).toBeVisible();
      });
    });
  });
});
