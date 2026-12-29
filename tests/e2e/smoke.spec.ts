import { expect, test } from '@playwright/test';

test('boots a WebGL canvas without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(String(err)));
  await page.goto('/?debug=1');
  await expect(page.locator('#app canvas')).toBeVisible();
  await expect(page.locator('#app')).toHaveAttribute('data-boot', 'ok');
  expect(errors).toEqual([]);
});
