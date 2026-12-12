import { expect, test } from '@playwright/test';

test('a visitor pastes a list into the calculator and sends it as an order', async ({ page }) => {
  await page.goto('/uk/order-calculator');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Калькулятор замовлення');

  await page.getByRole('button', { name: 'Вставити список' }).click();
  await page.getByLabel(/Список: у кожному рядку/).fill('700001 3');
  await page.getByRole('button', { name: 'Розпізнати' }).click();
  await expect(page.getByText('Розпізнано', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Додати до розрахунку: 1' }).click();

  await expect(page.getByText('Ручка-кноб E2E Тест')).toBeVisible();
  await expect(page.getByText(/1\s050 грн/).filter({ visible: true }).first()).toBeVisible();

  const order = page.locator('aside');
  await order.getByLabel(/Ім’я/).fill('Тест E2E');
  await order.getByLabel(/Телефон/).fill('0671234567');
  await order.getByRole('button', { name: 'Оформити замовлення' }).click();

  await expect(page.getByText('Замовлення прийнято')).toBeVisible();
  await expect(page.getByText('Номер замовлення')).toBeVisible();
});

test('a shared calculation opens from its link', async ({ page }) => {
  await page.goto('/ru/order-calculator#items=700001x2');
  await expect(page.getByText('Открыт расчёт по ссылке')).toBeVisible();
  await expect(page.getByText('Ручка-кноб E2E Тест')).toBeVisible();
  await expect(page).not.toHaveURL(/#items=/);
});
