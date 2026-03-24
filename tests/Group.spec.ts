import { test, expect } from '@playwright/test';
test.beforeEach(async()=>{
    console.log("Outside Each function") 

})
test.afterEach(async()=>{
    console.log("Outside Each function")
})

test.beforeAll(async()=>{
    console.log("Outside All function")
})

test.describe("Group one", async() => {

test("Group 1", async () => {
    console.log("Group 1") 
});

test("Group 2", async () => {
    console.log("Group 2") 
});
})
test.describe.skip("Group two", async () => {

test("Group 3", async () => {
    console.log("Group 3") 
});
test("Group 4", async () => {
    console.log("Group 4") 
});
})