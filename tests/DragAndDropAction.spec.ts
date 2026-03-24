import { test, expect } from '@playwright/test';

test("Drag and Drop action", async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/', {
    waitUntil: 'domcontentloaded'
  });

  const source = page.locator('#draggable');
  const target = page.locator('#droppable');
  const message = page.locator('#droppable p');

  await source.dragTo(target);

  await expect(message).toHaveText('Dropped!');
});