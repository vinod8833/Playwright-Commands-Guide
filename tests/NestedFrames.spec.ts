import { test, expect } from '@playwright/test';

test('Nested Frames', async ({ page }) => {

  await page.goto('https://demo.automationtesting.in/Frames.html');

  await page.locator("text=Iframe with in an Iframe").click();

  const inputBox = page
    .frameLocator('#Multiple iframe')   // parent frame
    .frameLocator('iframe')             // child frame
    .locator('input[type="text"]');

  await inputBox.fill('Vinod');
});