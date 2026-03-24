import { test, expect } from '@playwright/test';

test('annotations 1', async() => {
    console.log("First 1")
})

test.skip('annotations 2', async() => {
    console.log("second")
})

test.fail('annotations 3', async() => {
    expect(1).toEqual(2)
    console.log("third")
})

test.fixme('annotations 4', async() => {
    expect(1).toEqual(2)
    console.log("third")
})

test('annotations 5', async() => {
    test.slow()
    expect(1).toEqual(2)
    console.log("third")
})
