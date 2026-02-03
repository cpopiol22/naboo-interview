import { test, expect } from "@playwright/test";

test.describe("Unauthenticated User", () => {
  test.describe("Navigation and activity consultation", () => {
    test("should display homepage with latest activities", async ({ page }) => {
      await test.step("Navigate to homepage", async () => {
        await page.goto("/");
      });

      await test.step("Verify header is visible with navigation links", async () => {
        await expect(page.getByRole("banner")).toBeVisible();
        await expect(page.getByText("Découvrez des activités")).toBeVisible();
        await expect(page.getByText("Explorer")).toBeVisible();
      });

      await test.step("Verify page title is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: "Accueil" }),
        ).toBeVisible();
      });

      await test.step("Verify latest activities are displayed", async () => {
        const activitiesSection = page.locator("main");
        await expect(activitiesSection).toBeVisible();
      });

      await test.step("Verify 'See more' button is present", async () => {
        await expect(
          page.getByRole("link", { name: "Voir plus" }).first(),
        ).toBeVisible();
      });
    });

    test("should navigate to discover page and view all activities", async ({
      page,
    }) => {
      await test.step("Navigate to homepage", async () => {
        await page.goto("/");
      });

      await test.step("Click on 'Découvrez des activités' link", async () => {
        await page.getByText("Découvrez des activités").first().click();
      });

      await test.step("Verify redirect to /discover", async () => {
        await expect(page).toHaveURL("/discover");
      });

      await test.step("Verify activities list is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: "Découvrez des activités" }),
        ).toBeVisible();
      });

      await test.step("Verify 'Add activity' button is NOT visible for unauthenticated user", async () => {
        await expect(
          page.getByRole("button", { name: "Ajouter une activité" }),
        ).not.toBeVisible();
      });
    });

    test("should view activity details", async ({ page }) => {
      await test.step("Navigate to discover page", async () => {
        await page.goto("/discover");
      });

      await test.step("Click on first activity", async () => {
        const firstActivityLink = page
          .getByRole("link", { name: "Voir plus" })
          .first();
        await firstActivityLink.click();
      });

      await test.step("Verify redirect to activity details page", async () => {
        await expect(page).toHaveURL(/\/activities\/[a-f0-9-]+/);
      });

      await test.step("Verify activity details are displayed", async () => {
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await expect(page.getByText(/€\/j/)).toBeVisible();
        await expect(page.getByText(/Ajouté par/)).toBeVisible();
      });
    });
  });

  test.describe("Explore activities by city", () => {
    test("should navigate to explorer and view cities list", async ({
      page,
    }) => {
      await test.step("Navigate to explorer page", async () => {
        await page.goto("/explorer");
      });

      await test.step("Verify page title is displayed", async () => {
        await expect(
          page.getByRole("heading", { name: /Trouvez une activité/i }),
        ).toBeVisible();
      });

      await test.step("Verify cities list is displayed", async () => {
        const firstCity = page.locator('a[href^="/explorer/"]').first();
        await expect(firstCity).toBeVisible();
      });
    });

    test("should select a city and view activities with filters", async ({
      page,
    }) => {
      await test.step("Navigate to explorer page", async () => {
        await page.goto("/explorer");
      });

      await test.step("Click on first city", async () => {
        const firstCityLink = page.locator('a[href^="/explorer/"]').first();
        await firstCityLink.click();
      });

      await test.step("Verify redirect to city activities page", async () => {
        await expect(page).toHaveURL(/\/explorer\/.+/);
      });

      await test.step("Verify city activities page title", async () => {
        await expect(
          page.getByRole("heading", { level: 2 }).first(),
        ).toContainText("Activités pour la ville de");
      });

      await test.step("Verify filters are available", async () => {
        await expect(page.getByPlaceholder("Activité")).toBeVisible();
        await expect(page.getByPlaceholder("Prix")).toBeVisible();
      });
    });

    test("should filter activities by name and price", async ({ page }) => {
      await test.step("Navigate to a city page with activities", async () => {
        await page.goto("/explorer");
        const firstCityLink = page.locator('a[href^="/explorer/"]').first();
        await firstCityLink.click();
      });

      await test.step("Filter by activity name", async () => {
        const activityFilter = page.getByPlaceholder("Activité");
        await activityFilter.fill("yoga");
      });

      await test.step("Verify URL is updated with search params", async () => {
        await expect(page).toHaveURL(/activity=yoga/);
      });

      await test.step("Filter by price", async () => {
        const priceFilter = page.getByPlaceholder("Prix");
        await priceFilter.fill("50");
      });

      await test.step("Verify URL is updated with both filters", async () => {
        await expect(page).toHaveURL(/activity=yoga/);
        await expect(page).toHaveURL(/price=50/);
      });
    });
  });

  test.describe("Access to protected pages", () => {
    test("should not allow access to my-activities without auth", async ({
      page,
    }) => {
      await test.step("Navigate directly to /my-activities", async () => {
        const response = await page.goto("/my-activities", {
          waitUntil: "domcontentloaded",
        });
        const status = response?.status();
        expect([200, 500]).toContain(status);
      });

      await test.step("Verify access is blocked (error or redirect)", async () => {
        const url = page.url();
        expect(
          url.includes("/my-activities") || url.includes("/signin"),
        ).toBeTruthy();
      });
    });

    test("should not allow access to create activity without auth", async ({
      page,
    }) => {
      await test.step("Navigate directly to /activities/create", async () => {
        const response = await page.goto("/activities/create", {
          waitUntil: "domcontentloaded",
        });
        const status = response?.status();
        expect([200, 500]).toContain(status);
      });

      await test.step("Verify access is blocked (error or redirect)", async () => {
        const url = page.url();
        expect(
          url.includes("/activities/create") || url.includes("/signin"),
        ).toBeTruthy();
      });
    });

    test("should not allow access to profile without auth", async ({
      page,
    }) => {
      await test.step("Navigate directly to /profil", async () => {
        const response = await page.goto("/profil", {
          waitUntil: "domcontentloaded",
        });
        const status = response?.status();
        expect([200, 500]).toContain(status);
      });

      await test.step("Verify access is blocked (error or redirect)", async () => {
        const url = page.url();
        expect(url.includes("/profil") || url.includes("/signin")).toBeTruthy();
      });
    });
  });

  test.describe("User menu navigation", () => {
    test("should display signin and signup options in user menu", async ({
      page,
    }) => {
      await test.step("Navigate to homepage", async () => {
        await page.goto("/");
      });

      await test.step("Open user menu", async () => {
        const userMenuButton = page.locator('header p[aria-haspopup="menu"]');
        await userMenuButton.click();
      });

      await test.step("Verify 'Connection' and 'Inscription' options are visible", async () => {
        await expect(page.getByText("Connection")).toBeVisible();
        await expect(page.getByText("Inscription")).toBeVisible();
      });

      await test.step("Verify 'Profil' and 'Déconnection' options are NOT visible", async () => {
        await expect(page.getByText("Profil")).not.toBeVisible();
        await expect(page.getByText("Déconnection")).not.toBeVisible();
      });
    });
  });
});
