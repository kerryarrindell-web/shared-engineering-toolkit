const { test, expect } = require('@playwright/test');
const path = require('path');
test('sandbox page brand and CTA', async ({ page }) => {
  const file = 'file://' + path.resolve(__dirname, 'index.html');
  await page.goto(file);
  await expect(page.locator('#brand')).toHaveText('Shared Engineering Toolkit');
  await page.click('#go');
  await expect(page.locator('#status')).toBeVisible();
});
