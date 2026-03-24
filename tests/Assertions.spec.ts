import { test, expect } from '@playwright/test';

test('Assertions validations', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');

  await expect(page).toHaveURL('https://demo.automationtesting.in/Register.html');
  await expect(page).toHaveTitle(/Register/);


  await expect(page.getByPlaceholder('First Name')).toBeVisible();
  await expect(page.getByPlaceholder('First Name')).toBeEnabled();
//   await page.getByPlaceholder('First Name').fill('Vinod');
  await expect(page.getByPlaceholder('First Name')).toBeEmpty();

  await expect(page.getByPlaceholder('First Name')).toHaveCount(1);
  const checkboxes = page.locator('input[type="checkbox"]');
  await page.getByPlaceholder('First Name').fill('Vinod');

  await page.locator('#checkbox1').check();

  await expect(page.locator('#checkbox1')).toBeChecked();

});