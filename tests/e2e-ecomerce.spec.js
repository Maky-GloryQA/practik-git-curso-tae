import { test } from "@playwright/test";

test.describe("Probando Escenarios de Backend", () => {

  test("No trae imagenes", async ({ page }) => {
    await page.route('**/*.{png,jpg,jpeg,gif,svg}', route => route.abort());

    await page.goto('https://e2e-ecommerce-app.vercel.app/');
    await page.getByRole('textbox', { name: 'Search products...' }).fill('mens');
  });

  test("error 403", async ({ page }) => {
    await page.route('**/products', async (route) => {
      await route.fulfill({
        status: 403,
        body: JSON.stringify([])
      });
    });

    await page.goto('https://ecommerce-js-test.vercel.app/');
    await page.getByRole('textbox', { name: 'Search products...' }).fill('mens');
  });

  test("error 500", async ({ page }) => {
    await page.route('**/products', async (route) => {
      await route.fulfill({
        status: 500,
        body: JSON.stringify([])
      });
    });

    await page.goto('https://ecommerce-js-test.vercel.app/');
    await page.getByRole('textbox', { name: 'Search products...' }).fill('mens');
  });

});
