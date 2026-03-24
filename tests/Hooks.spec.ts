import { test, expect } from '@playwright/test';

test.beforeEach(async()=>{
    console.log("Before Each function") 

})
test.afterEach(async()=>{
    console.log("After Each function")
})

test.beforeAll(async()=>{
    console.log("Before All function")
})

test.afterAll(async()=>{
    console.log("After All function")
})

test("Hooks 1", async ({ page }) => {
    console.log("Hook 1") 
});

test("Hooks 2", async ({ page }) => {
    console.log("Hook 2") 
});
test("Hooks 3", async ({ page }) => {
    console.log("Hook 3") 
});