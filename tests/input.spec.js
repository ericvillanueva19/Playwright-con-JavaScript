import { test, expect } from '@playwright/test';

const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};


test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  // Espera a que el formulario exista (opcional pero recomendado)
  await page.locator('#userName').waitFor();

  await page.getByPlaceholder('Full Name').click();
  await page.getByPlaceholder('Full Name').fill('eric');
  await sleep(4000)
  await page.getByPlaceholder('name@example.com').click();
  await page.getByPlaceholder('name@example.com').type('ric@eric');
  await page.getByPlaceholder('Current Address').click();;
  await page.getByPlaceholder('Current Address').type('santiago');
  //await page.getByRole('button', { name: 'Submit' }).click({ timeout: 20000 });
  await page.getByRole('button', { name: 'Submit' }).press("Enter");
  await expect(page).toHaveTitle(/DEMO/);

  await sleep(4000)
  
});
test.only('test2', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  // Espera a que el formulario exista (opcional pero recomendado)
  await page.locator('#userName').waitFor();

  await page.getByPlaceholder('Full Name').click();
  await page.getByPlaceholder('Full Name').fill('david');
  await sleep(4000)
  await page.getByPlaceholder('name@example.com').click();
  await page.getByPlaceholder('name@example.com').type('btc@david');
  await page.getByPlaceholder('Current Address').click();;
  await page.getByPlaceholder('Current Address').type('romana');
  //await page.getByRole('button', { name: 'Submit' }).click({ timeout: 20000 });
  await page.getByRole('button', { name: 'Submit' }).press("Enter");
  await expect(page).toHaveTitle(/DEMO/);

  await sleep(4000)
  
});