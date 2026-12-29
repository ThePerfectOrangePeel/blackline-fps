import { expect, test } from '@playwright/test';

interface DebugState {
  state: string;
  drawCalls: number;
  triangles: number;
}

test('boots BLACKLINE with zero console errors and renders the scene', async ({ page }) => {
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
  await expect.poll(async () => {
    const st = await page.evaluate(() => (window as unknown as { __BLACKLINE: { getState(): DebugState } }).__BLACKLINE.getState());
    return st.state === 'menu' && st.drawCalls;
  }, { timeout: 30_000 }).toBeGreaterThan(10);
  const st = await page.evaluate(() => (window as unknown as { __BLACKLINE: { getState(): DebugState } }).__BLACKLINE.getState());
  expect(st.triangles).toBeGreaterThan(4000);
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'artifacts/title-1280x720.png' });
  expect(errors).toEqual([]);
});
