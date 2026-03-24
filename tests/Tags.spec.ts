import { test } from '@playwright/test';

test("tags Verifying", {tag: '@fast'}, async() => {

    console.log("test 1")
})

test("tags Verifying @fast", async() => {
    console.log("test 2")
})

test("tags Verifying 1", {tag: ['@slow', '@vrt'],},async() => {
    console.log("test 3")
})
