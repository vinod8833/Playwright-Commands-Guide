import { test, expect } from '@playwright/test';

test('Hard Vs Soft', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');


//   await page.getByLabel('Male', { exact: true }).click()
//   await page.getByLabel('Male', { exact: true }).check()
//   await expect(page.getByLabel('Male', { exact: true })).toBeChecked();
//   await expect(page.getByLabel('Male', { exact: true }).isChecked()).toBeTruthy();
//   await expect(page.locator("//*[text()=' Female']").unCheck()).toBeFalsy()




// const element = page.locator('#checkbox1');
// await element.check();   
// await expect(element).toBeChecked();


const checkbox = [
    '#checkbox1',
    '#checkbox2'
]
for(const ele of checkbox){
    await page.locator(ele).check();
}

//uncheckbox
for(const ele of checkbox){
    if(await page.locator(ele).ischecked()){
        await page.locator(ele).uncheck();
    }
}


});