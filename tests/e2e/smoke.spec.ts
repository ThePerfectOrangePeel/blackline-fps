import { expect, test } from '@playwright/test';

test('boots BLACKLINE with zero console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(String(err)));
  await page.goto('/?debug=1');
  await expect(page.locator('#stage canvas')).toBeVisible();
  await expect(page.locator('#app')).toHaveAttribute('data-boot', 'ok');
  await expect(page.locator('#screen-title')).toHaveClass(/active/);
  await expect(page.locator('.logo')).toContainText('BLACK');
  const api = await page.evaluate(() => typeof (window as unknown as { __BLACKLINE?: { getState?: unknown } }).__BLACKLINE?.getState);
  expect(api).toBe('function');
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'artifacts/title-1280x720.png' });
  expect(errors).toEqual([]);
});
