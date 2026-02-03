import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/existing-user.json";

setup("authenticate with existing user", async ({ page }) => {
  await page.goto("/signin");
  
  await page.getByLabel("Email").fill("user1@test.fr");
  await page.getByLabel("Mot de passe").fill("user1");
  await page.getByRole("button", { name: "Valider" }).click();

  await page.waitForURL(/\/(discover|$)/);

  await page.locator('header p[aria-haspopup="menu"]').click();
  await expect(page.getByText("Profil")).toBeVisible();

  await page.context().storageState({ path: authFile });
});
