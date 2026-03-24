import { test, expect } from '@playwright/test';

test('Frames', async ({ page }) => {
//   await page.goto('https://ui.vision/demo/webtest/frames/');

//   const frames = page.frames();
//   console.log('Count :::', frames.length);
//   for (const frame of frames) {
//     console.log(frame.url());


    // await page.goto('https://demo.automationtesting.in/Frames.html');

    // const myFrames = await page.frame("SingleFrames");

    const myFrames = await page.frame({ url: 'https://demo.automationtesting.in/SingleFrame.html'});
    await myFrames?.fill("//input[@type='text']", 'Vinod')

   
});