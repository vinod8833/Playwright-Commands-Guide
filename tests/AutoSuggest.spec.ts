import { test, expect } from '@playwright/test';

test('Auto Suggest dropdown', async ({ page }) => {
  await page.goto('https://www.redbus.in/', {
    waitUntil: 'networkidle',
    timeout: 120000,
  });

  await expect(page).toHaveURL('https://www.redbus.in/', { timeout: 20000 });
  const inputBox = page.locator('#srcinput');
  await expect(inputBox).toBeVisible({ timeout: 15000 });

  await inputBox.fill('mu');
  const suggestion = page.locator('[role="option"]:has-text("Mumbai")').first();
  await expect(suggestion).toBeVisible({ timeout: 15000 });
  await suggestion.click();

  await expect(inputBox).toHaveValue(/mumbai/i, { timeout: 5000 });
});