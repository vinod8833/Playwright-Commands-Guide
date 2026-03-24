import { test, expect } from '@playwright/test';

test('Alerts', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

    // await page.on('dialog', async dialog => {
    //     expect(dialog.type()).toContain('alert');
    //     expect(dialog.message()).toContain('I am a JS Alert');
    //     await dialog.accept();

    // })
    // await page.locator("//button[@onclick='jsAlert()']").click(); 
    
    
    
    // await page.on('dialog', async dialog => {
    //     expect(dialog.type()).toContain('confirm');
    //     expect(dialog.message()).toContain('I am a JS confirm');
    //     await dialog.accept();
    // })
    // await page.locator("//button[@onclick='jsConfirm()']").click(); 
    // await expect(page.locator('#result')).toHaveText('You clicked: Cancel');


    // await expect(page.locator('#result')).toHaveText('You clicked: Ok');



    await page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('I am a JS prompt');
        await dialog.accept('Vinod');
    })
    await page.locator("//button[@onclick='jsPrompt()']").click(); 
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');


});