import './style.css';
import { Game } from './game/game';

const app = document.getElementById('app') as HTMLElement;
try {
  const game = new Game();
  game.boot();
  app.dataset.boot = 'ok';
} catch (err) {
  app.dataset.boot = 'error';
  const box = document.createElement('pre');
  box.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#07090b;color:#e9e5db;padding:24px;font:14px monospace;white-space:pre-wrap;';
  box.textContent = `BLACKLINE failed to boot.\n${String(err)}\n${err instanceof Error ? err.stack ?? '' : ''}`;
  document.body.appendChild(box);
  // Keep the failure visible for automated checks.
  throw err;
}
