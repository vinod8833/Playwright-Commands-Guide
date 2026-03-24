import { test, expect } from '@playwright/test';

test('Hard Vs Soft', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');

//   await page.getByPlaceholder('First Name').fill('Vinod');
//   await expect(page.getByPlaceholder('First Name')).toBeVisible();
//   await expect(page.getByPlaceholder('First Name')).toBeEnabled();
//   await expect(page.getByPlaceholder('First Name')).toBeEmpty();


  await page.getByPlaceholder('First Name').fill('Vinod');
  await expect.soft(page.getByPlaceholder('First Name')).toBeVisible();
  await expect.soft(page.getByPlaceholder('First Name')).toBeEnabled();
  await expect.soft(page.getByPlaceholder('First Name')).toBeEmpty();

});