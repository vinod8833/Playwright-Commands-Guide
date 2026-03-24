import { test, expect } from '@playwright/test';
import path from 'path';

test("Screenshots", async ({ page }) => {
  await page.goto('https://demo.guru99.com/test/newtours/', {
    waitUntil: 'domcontentloaded'
  });

  // ✅ Take screenshot (PNG format)
  await page.screenshot({
    path: path.join(__dirname, 'myfile.png'),
    fullPage: true
  });

  
});