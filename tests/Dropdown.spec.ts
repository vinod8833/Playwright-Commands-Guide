import { test, expect } from '@playwright/test';

test('Dropdown', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  
  // Access dropdown directly from page (not in iframe)
  const dropdown = page.locator('select#country');
  
  await expect(dropdown).toBeVisible({ timeout: 10000 });

  const options = await page.locator('select#country option').allTextContents();

  console.log(options);

  const normalized = options.map(opt => opt.trim().toLowerCase());

  expect(normalized.includes('india')).toBeTruthy();
});