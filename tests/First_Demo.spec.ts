import { test, expect } from '@playwright/test';

test('First Demo test case', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle(/Google/);
  await expect(page.locator('#ZnpjSd')).toBeVisible()

});