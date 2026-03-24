import { test, expect } from '@playwright/test';

test('web table', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/', {
    waitUntil: 'load',
    timeout: 60000
  });

  const table = page.locator('#productTable');
  await expect(table).toBeVisible();

  // table headers
  const tableHeaders = table.locator('thead tr th');
  const count = await tableHeaders.count();
  console.log('Table header count :::', count);

// table rows count in body
  const rows = table.locator('tbody tr');
  const rowCount = await rows.count();
  console.log('Row count :::', rowCount);


  //  table cell count in body
  const cell = table.locator('tbody tr td');
  const cellCount = await cell.count();
  console.log('Cell count :::', cellCount);

  




  const tableRows = page.locator('#productTable tbody tr');

// ✅ filter row with text
const matchRow = tableRows.filter({
  hasText: '3'
});

// ✅ check checkbox in that row
await matchRow.locator('input[type="checkbox"]').check();



const page_locator = page.locator('#pagination li a');
  const paginationCount = await page_locator.count();
  for (let i = 0; i < paginationCount; i++) {
    if (i > 0) {
      await page_locator.nth(i).click();
      await page.waitForLoadState('networkidle');
    }
    const tableRows = page.locator('#productTable tbody tr');
    const rowCount = await tableRows.count();
    for (let j = 0; j < rowCount; j++) {
      const row = tableRows.nth(j);
      const cell_value = row.locator('td');
      const cellCount = await cell_value.count();
      for (let k = 0; k < cellCount; k++) {
        console.log(await cell_value.nth(k).textContent());
      }
    }
  }


});