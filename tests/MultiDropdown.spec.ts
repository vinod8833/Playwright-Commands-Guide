import { test, expect } from '@playwright/test';

test('Multi Dropdown select values', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
//   await page.locator('#colors').selectOption(['Red', 'Blue'])

const count = await page.locator('#colors option').count();
console.log(count); // prints actual count
  
});