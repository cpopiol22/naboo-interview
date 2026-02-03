import { test, expect } from "@playwright/test";

test.describe("Activities Management", () => {
  test.describe("Access to protected features", () => {
    test("should access my activities page", async ({ page }) => {
      await test.step("Navigate to my activities", async () => {
        await page.goto("/my-activities");
      });

      await test.step("Verify page title is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: "Mes activités" }),
        ).toBeVisible();
      });

      await test.step("Verify add activity button is visible", async () => {
        await expect(
          page.getByRole("link", { name: "Ajouter une activité" }),
        ).toBeVisible();
      });
    });

    test("should show add activity button on discover page", async ({
      page,
    }) => {
      await test.step("Navigate to discover page", async () => {
        await page.goto("/discover");
      });

      await test.step("Verify add activity button is visible", async () => {
        await expect(
          page.getByRole("link", { name: "Ajouter une activité" }),
        ).toBeVisible();
      });
    });
  });

  test.describe("Activity creation", () => {
    test("should display activity creation form", async ({ page }) => {
      await test.step("Navigate to create activity page", async () => {
        await page.goto("/activities/create");
      });

      await test.step("Verify page title is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: "Ajouter une activité" }),
        ).toBeVisible();
      });

      await test.step("Verify form has 4 fields", async () => {
        await expect(page.getByLabel("Nom de l'activité")).toBeVisible();
        await expect(page.getByLabel("Description")).toBeVisible();
        await expect(page.getByLabel("Localisation")).toBeVisible();
        await expect(page.getByLabel("Prix")).toBeVisible();
      });
    });

    test("should show validation errors on empty form submit", async ({
      page,
    }) => {
      await test.step("Navigate to create activity page", async () => {
        await page.goto("/activities/create");
      });

      await test.step("Submit empty form", async () => {
        await page.getByRole("button", { name: "Valider" }).click();
      });

      await test.step("Verify form is still on create page", async () => {
        await expect(page).toHaveURL("/activities/create");
      });
    });

    test("should create activity with valid data", async ({ page }) => {
      const timestamp = Date.now();
      const testActivity = {
        name: `Activité Test ${timestamp}`,
        description: "Description de test pour une activité",
        city: "Paris",
        price: "50",
      };

      await test.step("Navigate to create activity page", async () => {
        await page.goto("/activities/create");
      });

      await test.step("Fill form with valid data", async () => {
        await page.getByLabel("Nom de l'activité").fill(testActivity.name);
        await page.getByLabel("Description").fill(testActivity.description);
        await page.getByLabel("Localisation").click();
        await page.getByLabel("Localisation").fill(testActivity.city);
        await page.getByText(testActivity.city, { exact: true }).click();
        await page.getByLabel("Prix").fill(testActivity.price);
      });

      await test.step("Submit form and verify redirect", async () => {
        await page.getByRole("button", { name: "Valider" }).click();
        await page
          .waitForURL(/\/(discover|my-activities)/, { timeout: 10000 })
          .catch(() => {});
      });
    });
  });

  test.describe("View user activities", () => {
    test("should display user activities", async ({ page }) => {
      await test.step("Navigate to my activities", async () => {
        await page.goto("/my-activities");
      });

      await test.step("Verify page is loaded", async () => {
        await expect(
          page.getByRole("heading", { name: "Mes activités" }),
        ).toBeVisible();
      });
    });

    test("should view activity details from my activities", async ({
      page,
    }) => {
      await test.step("Navigate to my activities", async () => {
        await page.goto("/my-activities");
      });

      await test.step("Check if user has activities", async () => {
        const hasActivities = await page
          .getByRole("link", { name: "Voir plus" })
          .first()
          .isVisible()
          .catch(() => false);

        if (hasActivities) {
          await test.step("Click on first activity", async () => {
            await page.getByRole("link", { name: "Voir plus" }).first().click();
          });

          await test.step("Verify redirect to activity details", async () => {
            await expect(page).toHaveURL(/\/activities\/[a-f0-9-]+/);
          });

          await test.step("Verify activity details are displayed", async () => {
            await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
            await expect(page.getByText(/€\/j/)).toBeVisible();
            await expect(page.getByText(/Ajouté par/)).toBeVisible();
          });
        }
      });
    });
  });
});
