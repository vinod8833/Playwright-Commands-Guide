import {test} from '@playwright/test';

test('Locators', async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Register.html")

    // await page.locator('//input[@placeholder="First Name"]').fill('Vinod')
    // Xpath
    // await page.fill('//input[@placeholder="First Name"]', 'Vinod')

    //css
    await page.fill('[placeholder="First Name"]', 'Vinod')

    // await page.locator('//*[text()="Submit"]').click()

    // await page.click('//*[text()="Submit"]')

    
    //css
    // await page.click('#submitbtn')


    const elements = await page.$$('a');

    for (const element of elements) {
        const lin = await element.textContent();
        console.log(lin);
    }

    
    await page.waitForTimeout(2000)

})