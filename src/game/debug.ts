// Seeded debug surface, installed only for ?debug=1 or dev builds.

import type { Game, StartOptions } from './game';

export function installDebug(game: Game): void {
  const api = {
    version: '1.0.0',
    start(opts?: StartOptions) {
      return game.debugStart(opts ?? {});
    },
    teleport(x: number, z: number, layer: 0 | 1 = 0) {
      return game.debugTeleport(x, z, layer);
    },
    damage(target: number | 'player', amount: number, opts?: { head?: boolean; killer?: number }) {
      return game.debugDamage(target, amount, opts ?? {});
    },
    score(team: 0 | 1, kills: number) {
      game.debugScore(team, kills);
      return game.getState();
    },
    finish() {
      return game.debugFinish();
    },
    tick(seconds = 1) {
      return game.debugTick(seconds);
    },
    setSeed(seed: number) {
      game.setSeed(seed);
      return game.getSeed();
    },
    getState() {
      return game.getState();
    },
    pause() {
      game.pause();
    },
    resume() {
      game.resume();
    },
  };
  (window as unknown as { __BLACKLINE?: typeof api }).__BLACKLINE = api;
  document.documentElement.dataset.debug = '1';
}
