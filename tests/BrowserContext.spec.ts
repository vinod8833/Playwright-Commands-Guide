import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';

test("Browser Context Verifying", async () => {
  const browser: Browser = await chromium.launch({ headless: false });

  const context: BrowserContext = await browser.newContext();

  const page: Page = await context.newPage();

  await page.goto('https://www.google.com/');

  await browser.close();
});