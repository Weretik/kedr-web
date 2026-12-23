import { expect, test } from '@playwright/test';

test('products are downloaded as an Excel file', async ({ page }) => {
  await page.goto('/catalog');
  await page.getByRole('button', { name: 'Експорт в Excel' }).click();
  await expect(page.getByText(/У файлі буде \d+ товар/u)).toBeVisible();

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Завантажити Excel' }).click();

  expect((await download).suggestedFilename()).toMatch(/^kedr-tovary-\d{4}-\d{2}-\d{2}\.xlsx$/u);
});
