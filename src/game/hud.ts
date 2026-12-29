// Event-driven HUD: vitals, ammo, score, streak meter, crosshair, hitmarkers, damage directions, minimap.

import { MATCH_CFG, PLAYER_CFG, STREAK_CFG, TEAM_NAMES } from '../config';
import { RAD, clamp, formatTime } from '../util';
import { WEAPONS, spreadFor } from '../sim/weapons';
import { streakLabel } from '../sim/scoring';
import type { KillEvent, Match } from './match';
import { Minimap } from './minimap';
import { scoreTablesHtml } from './scoreboard';

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

export class Hud {
  private root = $('hud');
  private minimap: Minimap;
  private cache = new Map<string, string>();
  private bannerEl = $('banner');
  private bannerTimer = 0;
  private ddEls: HTMLDivElement[] = [];
  private hitmarkerEl = $('hitmarker');
  private hitTimer = 0;
  private popups = $('popups');
  private feed = $('killfeed');
  private scoreboardEl = $('scoreboard');
  private sbBody = $('sb-body');
  private sbTimer = $('sb-timer');
  private sbKey = '';
  private sbRefreshAt = 0;
  private streakBtn = $<HTMLButtonElement>('streak-btn');
  private streakQueueEl = $('streak-queue');
  private lastQueueKey = '';
  private crosshair = $('crosshair');
  onStreakClick: (() => void) | null = null;
  private visible = false;

  constructor() {
    this.minimap = new Minimap($<HTMLCanvasElement>('minimap'));
    for (let i = 0; i < 4; i++) {
      const d = document.createElement('div');
      d.className = 'dd';
      $('damage-dirs').appendChild(d);
      this.ddEls.push(d);
    }
    this.streakBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.onStreakClick?.();
    });
  }

  show(v: boolean): void {
    this.visible = v;
    this.root.classList.toggle('hidden', !v);
    if (!v) {
      this.setScoreboard(false);
      this.feed.innerHTML = '';
      this.popups.innerHTML = '';
      this.bannerEl.classList.add('hidden');
    }
  }

  private setText(id: string, text: string): void {
    if (this.cache.get(id) === text) return;
    this.cache.set(id, text);
    $(id).textContent = text;
  }

  private setClass(id: string, cls: string, on: boolean): void {
    const key = `${id}:${cls}`;
    const val = on ? '1' : '0';
    if (this.cache.get(key) === val) return;
    this.cache.set(key, val);
    $(id).classList.toggle(cls, on);
  }

  private setStyle(id: string, prop: string, value: string): void {
    const key = `${id}:${prop}`;
    if (this.cache.get(key) === value) return;
    this.cache.set(key, value);
    $(id).style.setProperty(prop, value);
  }

  // ---------------- event driven pieces ----------------

  addKill(ev: KillEvent): void {
    if (!this.visible) return;
    const row = document.createElement('div');
    const killerTeam = ev.killer?.team ?? null;
    const invert = killerTeam === 1;
    const mine = ev.killer?.isPlayer || ev.victim.isPlayer;
    row.className = `kf-row${invert ? ' inv' : ''}${mine ? ' me' : ''}`;
    const k = document.createElement('span');
    k.className = 'kf-k';
    k.textContent = ev.killer ? ev.killer.name : 'RIG';
    const w = document.createElement('b');
    w.textContent = ev.headshot ? '⌖' : '›';
    w.title = ev.weapon;
    const v = document.createElement('span');
    v.className = 'kf-v';
    v.textContent = ev.victim.name;
    row.append(k, w, v);
    this.feed.prepend(row);
    while (this.feed.children.length > 5) this.feed.lastElementChild?.remove();
    window.setTimeout(() => { row.remove(); }, 5200);
  }

  hitmarker(head: boolean, killed: boolean, armor = false): void {
    const el = this.hitmarkerEl;
    el.classList.remove('show', 'kill', 'head', 'armor');
    // force reflow to restart the CSS animation
    void el.offsetWidth;
    if (killed) el.classList.add('kill');
    if (head) el.classList.add('head');
    if (armor) el.classList.add('armor');
    el.classList.add('show');
    window.clearTimeout(this.hitTimer);
    this.hitTimer = window.setTimeout(() => el.classList.remove('show'), 190);
  }

  popup(html: string, cls = ''): void {
    if (!this.visible) return;
    const d = document.createElement('div');
    d.className = `popup ${cls}`;
    d.innerHTML = html;
    this.popups.appendChild(d);
    while (this.popups.children.length > 5) this.popups.firstElementChild?.remove();
    window.setTimeout(() => d.remove(), 1250);
  }

  showBanner(text: string, seconds = 2.2): void {
    this.bannerEl.textContent = text;
    this.bannerEl.classList.remove('hidden');
    this.bannerTimer = seconds;
  }

  // ---------------- per-frame update ----------------

  update(match: Match, dtReal: number, scoreboardOpen: boolean, perfText: string | null, nowReal: number): void {
    if (!this.visible) return;
    const p = match.player;
    const m = match.match;
    const now = match.now;

    if (this.bannerTimer > 0) {
      this.bannerTimer -= dtReal;
      if (this.bannerTimer <= 0) this.bannerEl.classList.add('hidden');
    }

    // Score / timer
    this.setText('score-0', String(m.scores[0]));
    this.setText('score-1', String(m.scores[1]));
    this.setText('match-timer', formatTime(m.timeLeft));
    this.setText('kill-limit', `FIRST TO ${m.killsToWin}`);

    // Vitals
    const hp = Math.max(0, Math.round(p.hp));
    this.setText('hp-num', String(hp));
    this.setStyle('hp-fill', 'width', `${clamp(hp, 0, 100)}%`);
    this.setClass('hp-fill', 'low', hp < 35);
    this.setClass('hp-fill', 'mid', hp >= 35 && hp < 70);
    const regenOn = p.alive && hp < 100 && now - p.lastDamageAt >= p.regenDelay;
    this.setClass('regen-hint', 'show', regenOn);
    if (regenOn) this.setText('regen-hint', 'REGENERATING');
    let vig = p.alive ? Math.pow(clamp(1 - hp / 60, 0, 1), 1.25) * 0.9 : 0;
    if (p.alive && now - p.lastDamageAt < 0.22) vig = Math.max(vig, 0.5);
    if (p.alive && hp < 35) vig *= 0.86 + 0.14 * Math.sin(nowReal * 0.007);
    this.setStyle('damage-vignette', 'opacity', clamp(vig, 0, 0.95).toFixed(3));

    // Flash overlay
    this.setStyle('flash-overlay', 'opacity', match.playerBlindAlpha().toFixed(3));

    // Weapon
    const def = WEAPONS[p.weapon];
    this.setText('weapon-name', def.name);
    this.setText('weapon-cls', def.cls);
    this.setText('ammo-mag', String(p.mag));
    this.setText('ammo-reserve', String(p.reserve));
    this.setClass('ammo-mag', 'low', p.mag <= Math.max(3, Math.floor(def.mag * 0.2)));
    let hint = '';
    if (p.reloading) hint = 'RELOADING';
    else if (p.mag === 0 && p.reserve === 0) hint = 'NO AMMO — SWAP';
    else if (p.mag <= Math.floor(def.mag * 0.25) && p.reserve > 0) hint = 'RELOAD [R]';
    else if (p.mag === 0) hint = 'RELOAD [R]';
    this.setClass('reload-hint', 'show', hint !== '');
    if (hint) this.setText('reload-hint', hint);
    this.setText('gear-frag', `FRAG ×${p.frags} G`);
    this.setText('gear-flash', `FLASH ×${p.flashes} F`);
    this.setText('gear-side', p.altWeapon ? 'M12 Q' : 'NO SIDEARM');
    this.setClass('gear-frag', 'empty', p.frags <= 0);
    this.setClass('gear-flash', 'empty', p.flashes <= 0);
    this.setClass('gear-side', 'empty', !p.altWeapon);

    // Crosshair
    const speed = Math.hypot(p.vx, p.vz);
    const spread = spreadFor(def, p.adsT, clamp(speed / PLAYER_CFG.sprintSpeed, 0, 1), p.grounded, p.bloom);
    const gap = 3 + spread * 7.2;
    this.setStyle('crosshair', '--gap', `${gap.toFixed(1)}px`);
    this.setStyle('crosshair', '--ch-op', String(clamp(1 - p.adsT * 1.35, 0, 1).toFixed(2)));
    const chDisp = p.alive ? 'visible' : 'hidden';
    if (this.cache.get('ch:disp') !== chDisp) { this.cache.set('ch:disp', chDisp); this.crosshair.style.visibility = chDisp; }

    // Streak panel
    const st = p.streak;
    const uavPct = Math.round(st.progressTo('uav') * 100);
    const skyPct = Math.round(st.progressTo('skyeye') * 100);
    this.setStyle('streak-uav-fill', 'width', `${uavPct}%`);
    this.setStyle('streak-sky-fill', 'width', `${skyPct}%`);
    this.setClass('streak-uav-fill', 'ready', st.earnedUav && !st.queue.includes('uav') && st.active?.id !== 'uav');
    this.setClass('streak-uav-fill', 'hot', st.active?.id === 'uav');
    this.setClass('streak-sky-fill', 'ready', st.earnedSkyeye && !st.queue.includes('skyeye') && st.active?.id !== 'skyeye');
    this.setClass('streak-sky-fill', 'hot', st.active?.id === 'skyeye');
    let activeTxt = '';
    if (st.active) activeTxt = `${streakLabel(st.active.id)} · ${Math.max(0, st.active.endsAt - now).toFixed(1)}s`;
    this.setText('streak-active', activeTxt);
    const qKey = st.queue.join(',');
    if (qKey !== this.lastQueueKey) {
      this.lastQueueKey = qKey;
      this.streakQueueEl.innerHTML = st.queue.map((q) => `<span class="streak-chip">${q === 'uav' ? 'UAV' : 'SKYEYE'}</span>`).join('');
    }
    const canAct = st.canActivate();
    this.streakBtn.disabled = !canAct;
    this.setText('streak-btn', st.queue.length > 0 ? (canAct ? `DEPLOY ${st.queue[0] === 'uav' ? 'UAV' : 'SKYEYE'} [X]` : `${st.queue.length} QUEUED`) : 'NO STREAK READY');
    if (st.revealUntil > now) this.setText('mm-status', st.active?.id === 'skyeye' ? 'SKYEYE LIVE' : 'UAV SWEEP');
    else if (st.queue.length > 0) this.setText('mm-status', 'STREAK READY [X]');
    else this.setText('mm-status', 'UAV STANDBY');

    // Damage direction arcs
    const dirs = match.damageDirs;
    const fwdX = -Math.sin(p.yaw);
    const fwdZ = -Math.cos(p.yaw);
    const rgtX = Math.cos(p.yaw);
    const rgtZ = -Math.sin(p.yaw);
    for (let i = 0; i < this.ddEls.length; i++) {
      const el = this.ddEls[i];
      const d = dirs[dirs.length - 1 - i];
      if (!d || !p.alive) { el.style.opacity = '0'; continue; }
      const age = now - d.t;
      const len = Math.hypot(d.dx, d.dz) || 1;
      const nx = d.dx / len;
      const nz = d.dz / len;
      const f = nx * fwdX + nz * fwdZ;
      const r = nx * rgtX + nz * rgtZ;
      const deg = Math.atan2(r, f) * RAD;
      const alpha = clamp(1 - age / 1.7, 0, 1);
      el.style.opacity = alpha.toFixed(2);
      el.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    }

    // Respawn overlay
    const dead = !p.alive && m.phase === 'playing';
    this.setClass('respawn-overlay', 'hidden', !dead);
    if (dead) {
      this.setText('respawn-count', Math.max(0, p.respawnAt - now).toFixed(1));
      const killer = match.actors.find((a) => a.id === p.lastAttackerId);
      this.setText('respawn-killer', killer && now - p.lastAttackerAt < 10 ? `KILLED BY ${killer.name}` : 'KILLED IN ACTION');
    }
    // Deploy countdown overlay
    const deploying = m.phase === 'deploy';
    this.setClass('countdown-overlay', 'hidden', !deploying);
    if (deploying) this.setText('countdown-big', String(Math.max(1, Math.ceil(m.countdown))));

    // Minimap
    this.minimap.draw(match);

    // FPS overlay
    const fpsEl = $('fps');
    if (perfText) {
      if (perfText !== this.cache.get('fps')) { this.cache.set('fps', perfText); fpsEl.textContent = perfText; }
      if (fpsEl.classList.contains('hidden')) fpsEl.classList.remove('hidden');
    } else if (!fpsEl.classList.contains('hidden')) {
      fpsEl.classList.add('hidden');
    }

    // Scoreboard overlay
    this.setScoreboard(scoreboardOpen);
    if (scoreboardOpen) {
      if (nowReal >= this.sbRefreshAt) {
        this.sbRefreshAt = nowReal + 400;
        const html = scoreTablesHtml(m, p.id);
        if (html !== this.sbKey) { this.sbKey = html; this.sbBody.innerHTML = html; }
        this.sbTimer.textContent = `${formatTime(m.timeLeft)} · FIRST TO ${m.killsToWin}`;
      }
    }
  }

  setScoreboard(open: boolean): void {
    if (open === !this.scoreboardEl.classList.contains('hidden')) return;
    this.scoreboardEl.classList.toggle('hidden', !open);
    if (open) this.sbRefreshAt = 0;
  }

  resetMatch(): void {
    this.cache.clear();
    this.feed.innerHTML = '';
    this.popups.innerHTML = '';
    this.lastQueueKey = '';
    this.sbKey = '';
    this.bannerTimer = 0;
    this.bannerEl.classList.add('hidden');
    this.scoreboardEl.classList.add('hidden');
  }
}

void MATCH_CFG;
void STREAK_CFG;
void TEAM_NAMES;
