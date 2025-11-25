// tests/example.spec.js
const { test, expect } = require('@playwright/test');

test('Home de nopCommerce carga', async ({ page }) => {
  await page.goto('/');                           // usa baseURL del config
  await expect(page).toHaveTitle(/nopCommerce/i); // valida título
});