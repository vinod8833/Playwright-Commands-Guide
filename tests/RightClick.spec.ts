import { test, expect } from '@playwright/test';
test("Right Click action", async ({ page }) => {

  await page.goto('https://demo.guru99.com/test/simple_context_menu.html', {
    waitUntil: 'domcontentloaded'
  });

  const button = page.locator("//span[text()='right click me']");
  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('clicked: paste');
    await dialog.accept();
  });

  await button.click({ button: 'right' });
  await page.locator("//span[text()='Paste']").click();

});