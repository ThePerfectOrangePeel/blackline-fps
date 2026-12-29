import { expect, test, type Page } from '@playwright/test';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface State {
  state: string;
  matchPhase: string;
  scores: [number, number];
  simTime: number;
  player: {
    x: number; y: number; z: number; hp: number; alive: boolean; mag: number; reserve: number; reloading: boolean;
    weapon: string; crouch: boolean; yaw: number; layer: number; blind: number;
    streak: { points: number; queue: string[]; active: { id: string; remaining: number } | null };
  };
  bots: { id: number; team: number; alive: boolean; x: number; y: number; z: number; layer: number; state: string; role: string; pathLen: number }[];
  actorsWithViews: number;
}

declare global {
  interface Window {
    __BLACKLINE: {
      start(opts?: Record<string, unknown>): State;
      teleport(x: number, z: number, layer?: 0 | 1): boolean;
      damage(target: number | 'player', amount: number, opts?: { head?: boolean }): boolean;
      score(team: 0 | 1, kills: number): State;
      finish(): boolean;
      setSeed(seed: number): number;
      getState(): State;
      pause(): void;
      resume(): void;
    };
  }
}

async function boot(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(String(err)));
  // Headless Chromium renders through SwiftShader; start at Low quality so fixed-step
  // simulation keeps real-time pace during gameplay assertions.
  await page.addInitScript(() => {
    try {
      const key = 'blackline.settings.v1';
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({ quality: 'low' }));
    } catch { /* storage unavailable */ }
  });
  await page.goto('/?debug=1');
  await expect(page.locator('#app')).toHaveAttribute('data-boot', 'ok');
  return errors;
}

async function getState(page: Page): Promise<State> {
  return page.evaluate(() => window.__BLACKLINE.getState());
}

async function startDebug(page: Page, opts: Record<string, unknown> = {}): Promise<void> {
  await page.evaluate((o) => {
    window.__BLACKLINE.start({ skipCountdown: true, ...o });
  }, opts);
  await expect.poll(async () => (await getState(page)).matchPhase, { timeout: 20_000 }).toBe('playing');
}

test('menus: loadout budget, settings, rebinding and persistence', async ({ page }) => {
  const errors = await boot(page);

  // Loadout
  await page.click('#btn-loadout');
  await expect(page.locator('#screen-loadout')).toHaveClass(/active/);
  await expect(page.locator('#loadout-budget-text')).toHaveText('9 / 10');
  await page.click('.lo-opt[data-kind="primary"][data-id="smg"]');
  await expect(page.locator('.lo-opt[data-kind="primary"][data-id="smg"]')).toHaveClass(/selected/);

  // Adding a third perk to the 9-point default is over budget (11/10) and must be rejected
  await page.click('.lo-opt[data-kind="perk"][data-id="quiet"]');
  await expect(page.locator('#loadout-msg')).toContainText('Over budget by 1');
  await expect(page.locator('.lo-opt[data-kind="perk"][data-id="quiet"]')).not.toHaveClass(/selected/);

  // Drop the flashbang (9 -> 8) and add SILENT TREAD -> exactly 10
  await page.click('.lo-opt[data-kind="flash"]');
  await page.click('.lo-opt[data-kind="perk"][data-id="quiet"]');
  await expect(page.locator('#loadout-budget-text')).toHaveText('10 / 10');
  await expect(page.locator('.lo-opt[data-kind="perk"][data-id="quiet"]')).toHaveClass(/selected/);
  await page.screenshot({ path: 'artifacts/loadout-1280x720.png' });
  await page.click('#loadout-back');
  await expect(page.locator('#screen-title')).toHaveClass(/active/);
  await expect(page.locator('#title-loadout-summary')).toContainText('P-9 WASP');
  await expect(page.locator('#title-loadout-summary')).toContainText('SILENT TREAD');
  await expect(page.locator('#title-loadout-summary')).toContainText('10/10');

  // Difficulty segment
  await page.click('#diff-segment button[data-diff="veteran"]');
  await expect(page.locator('#diff-segment button[data-diff="veteran"]')).toHaveClass(/active/);
  await page.click('#diff-segment button[data-diff="regular"]');

  // Settings
  await page.click('#btn-settings');
  await expect(page.locator('#screen-settings')).toHaveClass(/active/);
  await page.click('button[data-set-toggle="autoFire"]');
  await expect(page.locator('button[data-set-toggle="autoFire"]')).toHaveClass(/on/);
  await page.click('button[data-set-quality="medium"]');
  await expect(page.locator('button[data-set-quality="medium"]')).toHaveClass(/active/);
  await page.click('#settings-back');
  await expect(page.locator('#screen-title')).toHaveClass(/active/);

  // Controls rebinding
  await page.click('#btn-controls');
  await expect(page.locator('#screen-controls')).toHaveClass(/active/);
  await page.click('.kb-row[data-bind="reload"]');
  await expect(page.locator('.kb-row[data-bind="reload"]')).toHaveClass(/listening/);
  await page.keyboard.press('KeyT');
  await expect(page.locator('.kb-row[data-bind="reload"] .key')).toHaveText('T');
  await page.click('#controls-reset');
  await expect(page.locator('.kb-row[data-bind="reload"] .key')).toHaveText('R');
  await page.click('#controls-back');
  await expect(page.locator('#screen-title')).toHaveClass(/active/);

  // Persistence across reload
  await page.reload();
  await expect(page.locator('#app')).toHaveAttribute('data-boot', 'ok');
  await expect(page.locator('#title-loadout-summary')).toContainText('P-9 WASP');
  await expect(page.locator('#title-loadout-summary')).toContainText('10/10');
  await page.click('#btn-settings');
  await expect(page.locator('button[data-set-toggle="autoFire"]')).toHaveClass(/on/);
  await expect(page.locator('button[data-set-quality="medium"]')).toHaveClass(/active/);

  expect(errors).toEqual([]);
});

test('deploy from the title, move, fire and reload', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await boot(page);
  await page.click('#btn-deploy');
  await expect.poll(async () => (await getState(page)).matchPhase, { timeout: 30_000 }).toBe('playing');
  await page.waitForTimeout(200);

  const s0 = await getState(page);
  await page.keyboard.down('KeyW');
  await expect.poll(async () => (await getState(page)).player.z, { timeout: 10_000 }).toBeLessThan(s0.player.z - 1.0);
  await page.keyboard.up('KeyW');

  // Fire the AR for a short burst
  await page.mouse.move(640, 380);
  await page.mouse.down();
  await expect.poll(async () => (await getState(page)).player.mag, { timeout: 10_000 }).toBeLessThan(30);
  await page.mouse.up();
  const s2 = await getState(page);
  expect(s2.player.mag).toBeLessThan(30);

  // Reload
  await page.keyboard.press('KeyR');
  await expect.poll(async () => (await getState(page)).player.reloading, { timeout: 6000 }).toBe(true);
  await expect.poll(async () => (await getState(page)).player.mag, { timeout: 30_000 }).toBe(30);
  await page.screenshot({ path: 'artifacts/hud-1280x720.png' });
  expect(errors).toEqual([]);
});

test('damage, death and 3 second redeploy', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await boot(page);
  await startDebug(page, { seed: 7 });
  await page.evaluate(() => window.__BLACKLINE.damage('player', 40));
  await expect.poll(async () => (await getState(page)).player.hp, { timeout: 6000 }).toBe(60);

  await page.screenshot({ path: 'artifacts/hud-damaged-1280x720.png' });
  await page.evaluate(() => window.__BLACKLINE.damage('player', 500));
  await expect.poll(async () => (await getState(page)).player.alive, { timeout: 8000 }).toBe(false);
  await expect(page.locator('#respawn-overlay')).not.toHaveClass(/hidden/, { timeout: 8000 });
  await page.screenshot({ path: 'artifacts/death-1280x720.png' });

  await expect.poll(async () => (await getState(page)).player.alive, { timeout: 30_000 }).toBe(true);
  const s = await getState(page);
  expect(s.player.hp).toBe(100);
  expect(Math.abs(s.player.z - 19.5)).toBeLessThan(8);
  await expect(page.locator('#respawn-overlay')).toHaveClass(/hidden/, { timeout: 8000 });
  expect(errors).toEqual([]);
});

test('scoreboard, score to the cap, victory, rematch and three clean restarts', async ({ page }) => {
  test.setTimeout(240_000);
  const errors = await boot(page);
  await startDebug(page, { seed: 11, killsToWin: 10 });
  await page.evaluate(() => window.__BLACKLINE.score(0, 9));
  await expect.poll(async () => (await getState(page)).scores[0], { timeout: 6000 }).toBe(9);
  await expect(page.locator('#score-0')).toHaveText('9', { timeout: 8000 });

  await page.keyboard.down('Tab');
  await expect(page.locator('#scoreboard')).not.toHaveClass(/hidden/, { timeout: 8000 });
  await expect(page.locator('#sb-body')).toContainText('NIGHTJAR-1');
  await expect(page.locator('#sb-body')).toContainText('VULTURE');
  await page.keyboard.up('Tab');
  await expect(page.locator('#scoreboard')).toHaveClass(/hidden/, { timeout: 8000 });

  await page.evaluate(() => window.__BLACKLINE.score(0, 1));
  await expect(page.locator('#screen-result')).toHaveClass(/active/, { timeout: 25_000 });
  await expect(page.locator('#result-title')).toHaveText('VICTORY');
  await expect(page.locator('#result-tables')).toContainText('NIGHTJAR-1');
  await page.screenshot({ path: 'artifacts/result-1280x720.png' });

  for (let i = 0; i < 3; i++) {
    await page.click('#btn-rematch');
    await expect.poll(async () => (await getState(page)).matchPhase, { timeout: 45_000 }).toBe('playing');
    const s = await getState(page);
    expect(s.scores).toEqual([0, 0]);
    expect(s.actorsWithViews).toBe(7);
    expect(s.player.alive).toBe(true);
    if (i < 2) {
      // Finish the fresh match at the cap so the next iteration can rematch again.
      await page.evaluate(() => { window.__BLACKLINE.score(0, 60); });
      await expect(page.locator('#screen-result')).toHaveClass(/active/, { timeout: 45_000 });
    }
  }
  expect(errors).toEqual([]);
});

test('pause freezes the simulation and resume continues it', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await boot(page);
  await startDebug(page, { seed: 5 });
  await page.waitForTimeout(300);
  await page.keyboard.press('Escape');
  await expect(page.locator('#screen-pause')).toHaveClass(/active/, { timeout: 10_000 });
  const t1 = (await getState(page)).simTime;
  await page.waitForTimeout(600);
  const t2 = (await getState(page)).simTime;
  expect(Math.abs(t2 - t1)).toBeLessThan(0.06);
  await page.click('#btn-resume');
  await expect(page.locator('#screen-pause')).not.toHaveClass(/active/);
  await expect.poll(async () => (await getState(page)).simTime > t2 + 0.15, { timeout: 15_000 }).toBe(true);
  expect(errors).toEqual([]);
});

test('bots navigate both layers and put points on the board', async ({ page }) => {
  test.setTimeout(260_000);
  const errors = await boot(page);
  await startDebug(page, { seed: 2024, difficulty: 'regular' });
  const startSim = (await getState(page)).simTime;
  let sawCatwalk = false;
  let sawEngage = false;
  let scored = false;
  const startWall = Date.now();
  while (Date.now() - startWall < 210_000) {
    const s = await getState(page);
    if (s.bots.some((b) => b.layer === 1)) sawCatwalk = true;
    if (s.bots.some((b) => b.state === 'engage' || b.state === 'chase')) sawEngage = true;
    if (s.scores[0] + s.scores[1] >= 2) scored = true;
    if (sawCatwalk && sawEngage && scored) break;
    if (s.simTime - startSim > 85) break; // gave it 85 simulated seconds
    await page.waitForTimeout(350);
  }
  const final = await getState(page);
  expect(sawCatwalk, 'a bot should reach the catwalk (layer 1)').toBe(true);
  expect(sawEngage, 'bots should engage or chase enemies').toBe(true);
  expect(scored || final.scores[0] + final.scores[1] >= 2, `bots should score (got ${final.scores.join('-')})`).toBe(true);
  expect(errors).toEqual([]);
});
