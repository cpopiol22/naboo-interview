import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  const timestamp = Date.now();
  const testUser = {
    email: `test-${timestamp}@example.com`,
    password: "TestPassword123!",
    firstName: "monPrenom",
    lastName: "monNom",
  };

  await page.goto("/signup");
  await page.getByLabel("Email").fill(testUser.email);
  await page.getByLabel("Mot de passe").fill(testUser.password);
  await page.getByLabel("First name").fill(testUser.firstName);
  await page.getByLabel("Last name").fill(testUser.lastName);
  await page.getByRole("button", { name: "Valider" }).click();

  await page.waitForURL(/\/(discover|signin|$)/);

  const currentUrl = page.url();
  if (currentUrl.includes("/signin")) {
    await page.getByLabel("Email").fill(testUser.email);
    await page.getByLabel("Mot de passe").fill(testUser.password);
    await page.getByRole("button", { name: "Valider" }).click();
    await page.waitForURL(/\/(discover|$)/);
  }

  await page.locator('header p[aria-haspopup="menu"]').click();
  await expect(page.getByText("Profil")).toBeVisible();

  await page.context().storageState({ path: authFile });
});
