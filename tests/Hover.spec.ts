import { test, expect } from '@playwright/test';

test("Mouse Hover action", async ({ page }) => {
  test.slow()
  await page.goto('https://demo.automationtesting.in/Register.html');
  
  const menu = page.locator("//a[normalize-space()='Interactions']");
  await menu.hover();

const subMenu = page.locator("//a[normalize-space()='Drag and Drop']");
await subMenu.click();

})