import { expect, test } from '@playwright/test';

test('the home page renders and has a title', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle(/\S/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('the landing page links to every section', async ({ page }) => {
  await page.goto('/');
  for (const id of ['demo', 'features', 'quick-add', 'pricing', 'faq']) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
});

test('the demo list adds, completes and deletes tasks', async ({ page }) => {
  await page.goto('/');
  const list = page.getByRole('list', { name: 'Today’s tasks' });
  const count = page.locator('#demo-count');
  await expect(count).toHaveText('3 left');

  await page.getByLabel('New task').fill('Buy oat milk');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(list.getByText('Buy oat milk')).toBeVisible();
  await expect(count).toHaveText('4 left');

  await list.getByRole('checkbox', { name: 'Buy oat milk' }).check();
  await expect(count).toHaveText('3 left');

  await list.getByRole('button', { name: 'Delete “Buy oat milk”' }).click();
  await expect(list.getByText('Buy oat milk')).toHaveCount(0);
});
