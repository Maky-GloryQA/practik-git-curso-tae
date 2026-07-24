/*
Hacer un set de pruebas de comportamientos entre front y back:

Site: https://github.com/ljcl79/e2e-playwright-talend-adl 
Escenarios:
0 productos retornados. Esperado: Mensaje de que no hay productos disponibles.
Error 403. Mensaje de que se intentó una operación no valida.
Error 500. Mensaje de que ocurrió un error de backend
*/

import test, { expect } from "@playwright/test";

test.describe("Testing Backend Scenarios", () => {
    test("any products", async ({ page }) => {
        // Se simula la respuesta del backend para que retorne un array vacío de productos pero con un status 200.
        await page.route('**/products', async (route, request) => { //**/products es la API (se busca en network)
            await route.fulfill({
              status: 200,
              body: JSON.stringify([])
            });
        });
        await page.goto('https://e2e-ecommerce-app.vercel.app/');
        await expect(page.locator('#products-empty')).toBeVisible();
    });

    test("client error", async ({ page }) => {
        await page.route('**/products', async (route, request) => {
          await route.fulfill({
              status: 403
            });
        });
        await page.goto('https://e2e-ecommerce-app.vercel.app/');
        await expect(page.locator('#products-error')).toHaveText('Se intentó acceso no autorizado');
    });

    test.only("server error", async ({ page }) => {
        await page.route('**/products', async (route, request) => {
            await route.fulfill({
              status: 500
            });
        });
        await page.goto('https://e2e-ecommerce-app.vercel.app/');
        await expect(page.locator('#products-error')).toHaveText('Error general de la aplicación');
    })
});