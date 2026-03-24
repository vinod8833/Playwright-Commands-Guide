import { test, expect } from '@playwright/test';

test('Hard Vs Soft', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');


  await expect.soft(page.getByPlaceholder('First Name')).toBeVisible();
  await expect.soft(page.getByPlaceholder('First Name')).toBeEditable();
  await expect.soft(page.getByPlaceholder('First Name')).toBeEnabled();
  await expect.soft(page.getByPlaceholder('First Name')).toBeEmpty();
  await page.getByPlaceholder('First Name').fill('Vinod');

//   await page.locator('[placeholder="First Name"]').fill('Vinod');
//   await page.fill('[placeholder="First Name"]', 'Vinod');

  await page.getByPlaceholder('First Name').clear();
  await page.getByPlaceholder('First Name').fill('Kumar');





});