import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('link', { name: 'Fashion' }).click();
  await page.locator('div').filter({ hasText: '✕LoginGet access to your' }).first().click();
  await page.locator('iframe[name="a-id6nsgcpg2gq"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.getByRole('button', { name: 'vijay thalapathy' }).click();
  await page.getByRole('button', { name: 'Image of Actor Vijay’s maiden' }).click();
  await page.getByRole('button', { name: 'Image of Actor Vijay’s maiden' }).click();
  await page.getByRole('link', { name: 'Images', exact: true }).click();
  await page.locator('[name="btnK"]').first().click();
  await page.getByRole('button', { name: 'Vijay (actor) - Wikipedia' }).first().click();
});