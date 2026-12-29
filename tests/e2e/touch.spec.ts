import { expect, test, type Page } from '@playwright/test';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface State {
  matchPhase: string;
  player: { x: number; y: number; z: number; mag: number; yaw: number; crouch: boolean; reloading: boolean; layer: number };
}

async function getState(page: Page): Promise<State> {
  return page.evaluate(() => (window as any).__BLACKLINE.getState());
}

test.describe('touch landscape 844x390', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });

  test('touch UI: stick moves, fire drag-aims, buttons respond, layout fits', async ({ page }) => {
    test.setTimeout(90_000);
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.addInitScript(() => {
      try {
        const key = 'blackline.settings.v1';
        if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({ quality: 'low' }));
      } catch { /* storage unavailable */ }
    });
    await page.goto('/?debug=1&touch=1');
    await expect(page.locator('#app')).toHaveAttribute('data-boot', 'ok');
    await expect(page.locator('#screen-title')).toHaveClass(/active/);
    await page.screenshot({ path: 'artifacts/title-844x390.png' });

    await page.click('#btn-deploy');
    await expect.poll(async () => (await getState(page)).matchPhase, { timeout: 30_000 }).toBe('playing');
    await expect(page.locator('#touch-ui')).not.toHaveClass(/hidden/, { timeout: 8000 });
    await expect(page.locator('#streak-panel')).toBeHidden();

    // Core touch buttons fit inside the 844x390 viewport
    const boxes = await page.evaluate(() => ['touch-stick', 't-fire', 't-pause', 't-jump', 't-ads', 't-streak', 't-frag', 't-score'].map((id) => {
      const r = document.getElementById(id)!.getBoundingClientRect();
      return { id, x: r.x, y: r.y, w: r.width, h: r.height, vw: window.innerWidth, vh: window.innerHeight };
    }));
    for (const b of boxes) {
      expect(b.x, `${b.id} left`).toBeGreaterThanOrEqual(-1);
      expect(b.y, `${b.id} top`).toBeGreaterThanOrEqual(-1);
      expect(b.x + b.w, `${b.id} right`).toBeLessThanOrEqual(b.vw + 1);
      expect(b.y + b.h, `${b.id} bottom`).toBeLessThanOrEqual(b.vh + 1);
    }

    // Left stick pushed forward moves the operator north
    const before = await getState(page);
    await page.evaluate(() => {
      const el = document.getElementById('touch-stick')!;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const mk = (type: string, x: number, y: number) => new PointerEvent(type, { pointerId: 11, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true });
      el.dispatchEvent(mk('pointerdown', cx, cy));
      el.dispatchEvent(mk('pointermove', cx, cy - 42));
    });
    await expect.poll(async () => (await getState(page)).player.z, { timeout: 12_000 }).toBeLessThan(before.player.z - 1.0);
    await page.evaluate(() => {
      const el = document.getElementById('touch-stick')!;
      const r = el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent('pointerup', { pointerId: 11, pointerType: 'touch', clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 - 42, bubbles: true }));
    });

    // Fire while dragging on the fire button: rounds leave and the view turns right
    const b4 = await getState(page);
    await page.evaluate(() => {
      const el = document.getElementById('t-fire')!;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 12, pointerType: 'touch', clientX: cx, clientY: cy, bubbles: true, cancelable: true }));
      el.dispatchEvent(new PointerEvent('pointermove', { pointerId: 12, pointerType: 'touch', clientX: cx + 34, clientY: cy + 6, bubbles: true }));
    });
    await expect.poll(async () => (await getState(page)).player.mag, { timeout: 10_000 }).toBeLessThan(b4.player.mag);
    await page.evaluate(() => {
      const el = document.getElementById('t-fire')!;
      const r = el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent('pointerup', { pointerId: 12, pointerType: 'touch', clientX: r.left + r.width / 2 + 34, clientY: r.top + r.height / 2 + 6, bubbles: true }));
    });
    const fired = await getState(page);
    expect(fired.player.mag).toBeLessThan(b4.player.mag);
    expect(fired.player.yaw).toBeLessThan(b4.player.yaw - 0.01);

    // Action buttons: crouch toggle, reload, scoreboard toggle
    await page.evaluate(() => {
      const tap = (id: string, pid: number) => {
        const el = document.getElementById(id)!;
        el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: pid, pointerType: 'touch', bubbles: true, cancelable: true }));
        el.dispatchEvent(new PointerEvent('pointerup', { pointerId: pid, pointerType: 'touch', bubbles: true }));
      };
      tap('t-crouch', 13);
      tap('t-reload', 14);
      tap('t-score', 15);
    });
    await expect.poll(async () => (await getState(page)).player.crouch, { timeout: 8000 }).toBe(true);
    await expect.poll(async () => (await getState(page)).player.reloading, { timeout: 8000 }).toBe(true);
    await expect(page.locator('#scoreboard')).not.toHaveClass(/hidden/, { timeout: 8000 });
    await page.evaluate(() => {
      const el = document.getElementById('t-score')!;
      el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 17, pointerType: 'touch', bubbles: true, cancelable: true }));
    });
    await expect(page.locator('#scoreboard')).toHaveClass(/hidden/, { timeout: 8000 });
    await page.screenshot({ path: 'artifacts/touch-844x390.png' });

    // Pause button opens a pause panel that fits the small landscape screen
    await page.evaluate(() => {
      const el = document.getElementById('t-pause')!;
      el.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 16, pointerType: 'touch', bubbles: true, cancelable: true }));
    });
    await expect(page.locator('#screen-pause')).toHaveClass(/active/, { timeout: 8000 });
    const panel = await page.locator('#screen-pause .panel-wrap').boundingBox();
    expect(panel).not.toBeNull();
    expect(panel!.width).toBeLessThanOrEqual(844);
    expect(panel!.height).toBeLessThanOrEqual(390);
    await expect(page.locator('#btn-resume')).toBeVisible();
    await page.screenshot({ path: 'artifacts/pause-844x390.png' });

    expect(errors).toEqual([]);
  });
});
