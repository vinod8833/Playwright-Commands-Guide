import {test, expect} from '@playwright/test';

test('Built in Locators', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');
//   await page.getByPlaceholder('First Name').fill('Vinod')

//   await page.getByRole('button', { name: 'Submit' }).click();


    await page.goto('https://demo.guru99.com/test/newtours/')
    await expect(page.getByAltText('Featured Destination: Aruba')).toBeVisible()
    await expect(page.getByAltText('User Name:')).toBeVisible();


  await page.waitForTimeout(2000)
});