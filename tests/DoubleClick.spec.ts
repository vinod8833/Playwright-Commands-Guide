import { test, expect } from '@playwright/test';
test("Double Click action", async ({ page }) => {

  await page.goto('https://demo.guru99.com/test/simple_context_menu.html', {
    waitUntil: 'domcontentloaded'
  });

  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('You double clicked me.. Thank You..');
    await dialog.accept();
  });

  const button = page.locator("//button[@ondblclick='myFunction()']");
  await button.dblclick();

});