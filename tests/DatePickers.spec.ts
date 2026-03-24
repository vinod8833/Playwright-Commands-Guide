import { test, expect } from '@playwright/test';

test('Date Picker', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const calendar = page.locator('#datepicker');
  const date = "24";
  const year = "2026";
  const month = "March";
  await calendar.click();

  while (true) {
    const currentMonth = await page.locator('.ui-datepicker-month').textContent();
    const currentYear = await page.locator('.ui-datepicker-year').textContent();

    if (currentYear === year && currentMonth === month) {
      break;
    }
    await page.locator('.ui-icon.ui-icon-circle-triangle-e').click();
  }

  await page.locator(`//a[text()="${date}"]`).click();
});