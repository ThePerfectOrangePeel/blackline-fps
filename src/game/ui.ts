// Screen manager + DOM for title, create-a-class, settings, controls, pause and result screens.

import { FOV_CFG, SENS_CFG, TEAM_NAMES, type Difficulty, type PerkId, type Quality } from '../config';
import { formatTime } from '../util';
import {
  LOADOUT_CFG, PERKS, loadoutCost, loadoutEffects, validateLoadout, type Loadout,
} from '../sim/loadout';
import { PRIMARY_IDS, WEAPONS, shotsToKill, ttkMs, type WeaponId } from '../sim/weapons';
import type { TdmMatch } from '../sim/match';
import { scoreTablesHtml } from './scoreboard';
import {
  DEFAULT_KEYBINDS, KEYBIND_LABELS, KEYBIND_ORDER, keyLabel,
  type BindAction, type Keybinds, type Settings,
} from './settings';

export type ScreenName = 'title' | 'loadout' | 'settings' | 'controls' | 'pause' | 'result';

export interface UiHost {
  readonly settings: Settings;
  readonly keybinds: Keybinds;
  getLoadout(): Loadout;
  setLoadout(l: Loadout): void;
  setKeybinds(k: Keybinds): void;
  resetSettings(): void;
  onDeploy(): void;
  onRematch(): void;
  onQuit(): void;
  onResume(): void;
  onSettingsChanged(persist?: boolean): void;
  onUiSound(kind: 'ui' | 'ui_confirm'): void;
}

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

interface SettingRowDef {
  key: keyof Settings;
  label: string;
  sub: string;
  kind: 'range' | 'toggle' | 'segment';
  min?: number;
  max?: number;
  step?: number;
  fmt?: (v: number) => string;
}

const SETTING_ROWS: SettingRowDef[] = [
  { key: 'sensitivity', label: 'Look sensitivity', sub: 'Mouse and touch look speed', kind: 'range', min: SENS_CFG.min, max: SENS_CFG.max, step: 0.05, fmt: (v) => `×${v.toFixed(2)}` },
  { key: 'fov', label: 'Field of view', sub: 'Vertical base FOV before ADS zoom', kind: 'range', min: FOV_CFG.min, max: FOV_CFG.max, step: 1, fmt: (v) => `${Math.round(v)}°` },
  { key: 'master', label: 'Master volume', sub: 'All game audio', kind: 'range', min: 0, max: 1, step: 0.01, fmt: (v) => `${Math.round(v * 100)}` },
  { key: 'music', label: 'Music volume', sub: 'Menu and match score', kind: 'range', min: 0, max: 1, step: 0.01, fmt: (v) => `${Math.round(v * 100)}` },
  { key: 'sfx', label: 'Effects volume', sub: 'Weapons, foley, ambience', kind: 'range', min: 0, max: 1, step: 0.01, fmt: (v) => `${Math.round(v * 100)}` },
  { key: 'quality', label: 'Render quality', sub: 'Shadows, bloom, resolution cap and rain density', kind: 'segment' },
  { key: 'reduceShake', label: 'Reduce screen shake', sub: 'Scales all recoil and impact trauma', kind: 'toggle' },
  { key: 'reduceFlash', label: 'Reduce flash intensity', sub: 'Dim mode for flashbangs', kind: 'toggle' },
  { key: 'invertY', label: 'Invert look Y', sub: 'Push forward to look down', kind: 'toggle' },
  { key: 'autoFire', label: 'Auto-fire on hold', sub: 'Holding fire repeats semi-auto weapons (touch)', kind: 'toggle' },
  { key: 'touchOpacity', label: 'Touch control opacity', sub: 'Virtual stick and buttons', kind: 'range', min: 0.25, max: 1, step: 0.01, fmt: (v) => `${Math.round(v * 100)}` },
  { key: 'showFps', label: 'Performance overlay', sub: 'FPS, frame time, draw calls', kind: 'toggle' },
];

const QUALITY_OPTIONS: { value: Quality; label: string }[] = [
  { value: 'low', label: 'LOW' },
  { value: 'medium', label: 'MED' },
  { value: 'high', label: 'HIGH' },
];

export class UI {
  private screens: Record<string, HTMLElement> = {};
  current: ScreenName = 'title';
  private returnTo: 'title' | 'pause' = 'title';
  private listeningAction: BindAction | null = null;
  private loadoutMsg = '';
  private loadoutMsgErr = false;

  constructor(private host: UiHost) {
    for (const s of Array.from(document.querySelectorAll<HTMLElement>('.screen'))) {
      const name = s.dataset.screen;
      if (name) this.screens[name] = s;
    }
    this.wireNav();
    window.addEventListener('keydown', this.onKeyCapture, true);
    this.refreshTitle();
  }

  show(name: ScreenName): void {
    this.current = name ?? 'title';
    for (const [key, el] of Object.entries(this.screens)) {
      el.classList.toggle('active', key === this.current);
    }
    if (this.listeningAction) { this.listeningAction = null; }
  }

  hideAll(): void {
    for (const el of Object.values(this.screens)) el.classList.remove('active');
  }

  // ---------------- navigation wiring ----------------

  private wireNav(): void {
    const click = (id: string, fn: () => void) => {
      $(id).addEventListener('click', (e) => {
        e.preventDefault();
        this.host.onUiSound('ui');
        fn();
      });
    };
    click('btn-deploy', () => { this.host.onUiSound('ui_confirm'); this.host.onDeploy(); });
    click('btn-loadout', () => { this.renderLoadout(); this.show('loadout'); });
    click('btn-settings', () => { this.returnTo = 'title'; this.renderSettings(); this.show('settings'); });
    click('btn-controls', () => { this.returnTo = 'title'; this.renderControls(); this.show('controls'); });
    click('loadout-back', () => { this.refreshTitle(); this.show('title'); });
    click('loadout-deploy', () => { this.host.onUiSound('ui_confirm'); this.host.onDeploy(); });
    click('settings-back', () => {
      this.host.onSettingsChanged(true);
      if (this.returnTo === 'pause') { this.refreshPause(); this.show('pause'); } else { this.refreshTitle(); this.show('title'); }
    });
    click('settings-reset', () => { this.host.resetSettings(); this.renderSettings(); this.host.onSettingsChanged(true); });
    click('controls-back', () => {
      if (this.returnTo === 'pause') { this.refreshPause(); this.show('pause'); } else { this.refreshTitle(); this.show('title'); }
    });
    click('controls-reset', () => { this.host.setKeybinds({ ...DEFAULT_KEYBINDS }); this.renderControls(); });
    click('btn-resume', () => { this.host.onUiSound('ui_confirm'); this.host.onResume(); });
    click('btn-pause-settings', () => { this.returnTo = 'pause'; this.renderSettings(); this.show('settings'); });
    click('btn-pause-controls', () => { this.returnTo = 'pause'; this.renderControls(); this.show('controls'); });
    click('btn-quit', () => { this.host.onQuit(); });
    click('btn-rematch', () => { this.host.onUiSound('ui_confirm'); this.host.onRematch(); });
    click('btn-menu', () => { this.host.onQuit(); });

    $(`diff-segment`).addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest('button[data-diff]') as HTMLButtonElement | null;
      if (!btn) return;
      this.host.settings.difficulty = btn.dataset.diff as Difficulty;
      this.host.onSettingsChanged(true);
      this.host.onUiSound('ui');
      this.refreshTitle();
    });
    $('loadout-list').addEventListener('click', (e) => {
      const opt = (e.target as HTMLElement).closest('[data-kind]') as HTMLElement | null;
      if (!opt) return;
      this.onLoadoutClick(opt.dataset.kind as string, opt.dataset.id as string);
    });
  }

  // ---------------- title ----------------

  refreshTitle(): void {
    const s = this.host.settings;
    for (const b of Array.from($('diff-segment').querySelectorAll<HTMLButtonElement>('button[data-diff]'))) {
      b.classList.toggle('active', b.dataset.diff === s.difficulty);
    }
    const l = this.host.getLoadout();
    const fx = loadoutEffects(l);
    const p = WEAPONS[l.primary];
    const names = PERKS.filter((k) => l.perks.includes(k.id)).map((k) => k.name);
    const kit = [
      `<b>${p.name}</b>`,
      l.pistol ? 'M12 SIDEARM' : null,
      l.frag ? 'FRAG' : null,
      l.flash ? 'FLASH' : null,
      names.length ? names.join(' + ') : 'NO PERKS',
    ].filter(Boolean).join(' · ');
    $('title-loadout-summary').innerHTML = `${kit} — <b>${loadoutCost(l)}/${LOADOUT_CFG.maxPoints} PTS</b> · DIFFICULTY <b>${s.difficulty.toUpperCase()}</b> · ${fx.regenDelay}s REGEN`;
  }

  // ---------------- loadout ----------------

  private onLoadoutClick(kind: string, id: string): void {
    const cur = this.host.getLoadout();
    const next: Loadout = { ...cur, perks: [...cur.perks] };
    if (kind === 'primary') {
      if (id !== 'ar' && id !== 'smg') return;
      next.primary = id as WeaponId;
    } else if (kind === 'pistol') next.pistol = !next.pistol;
    else if (kind === 'frag') next.frag = !next.frag;
    else if (kind === 'flash') next.flash = !next.flash;
    else if (kind === 'perk') {
      const p = id as PerkId;
      if (next.perks.includes(p)) next.perks = next.perks.filter((k) => k !== p);
      else if (next.perks.length < 4) next.perks.push(p);
    }
    const v = validateLoadout(next);
    if (!v.ok) {
      this.loadoutMsg = v.errors.join(' ');
      this.loadoutMsgErr = true;
      this.host.onUiSound('ui');
      this.renderLoadout();
      return;
    }
    this.host.setLoadout(next);
    this.loadoutMsgErr = false;
    this.loadoutMsg = v.cost < LOADOUT_CFG.maxPoints ? `${LOADOUT_CFG.maxPoints - v.cost} POINT${LOADOUT_CFG.maxPoints - v.cost === 1 ? '' : 'S'} UNSPENT — ALLOWED` : 'FULL KIT — 10 / 10 POINTS';
    this.host.onUiSound('ui_confirm');
    this.host.onSettingsChanged(true);
    this.renderLoadout();
  }

  renderLoadout(): void {
    const l = this.host.getLoadout();
    const cost = loadoutCost(l);
    const fx = loadoutEffects(l);
    const pips: string[] = [];
    for (let i = 0; i < LOADOUT_CFG.maxPoints; i++) {
      pips.push(`<span class="budget-pip ${i < cost ? (i < LOADOUT_CFG.maxPoints ? 'on' : 'over') : ''}"></span>`);
    }
    $('loadout-budget-bar').innerHTML = pips.join('');
    $('loadout-budget-text').textContent = `${cost} / ${LOADOUT_CFG.maxPoints}`;
    $('loadout-budget-text').style.color = cost > LOADOUT_CFG.maxPoints ? 'var(--danger)' : 'var(--ink)';
    const msg = $('loadout-msg');
    msg.textContent = this.loadoutMsg || 'PICK OPTIONS AGAINST A 10-POINT BUDGET. UNSPENT POINTS ARE ALLOWED.';
    msg.style.color = this.loadoutMsgErr ? 'var(--danger)' : 'var(--muted)';

    const opt = (kind: string, id: string, name: string, sub: string, costTxt: string, selected: boolean): string => `
      <button type="button" class="lo-opt${selected ? ' selected' : ''}" data-kind="${kind}" data-id="${id}">
        <span><span class="lo-name">${name}</span><span class="lo-sub">${sub}</span></span>
        <span class="lo-cost">${costTxt}</span>
      </button>`;

    const primaryOpts = PRIMARY_IDS.map((wid) => {
      const d = WEAPONS[wid];
      return opt('primary', wid, d.name, `${d.cls} · ${d.rpm} RPM · ${shotsToKill(d, 10, false)}-shot body`, `${LOADOUT_CFG.primaryPoints} PTS`, l.primary === wid);
    }).join('');

    const perkOpts = PERKS.map((k) => opt('perk', k.id, k.name, k.desc, `${LOADOUT_CFG.perkPoints} PTS`, l.perks.includes(k.id))).join('');

    $('loadout-list').innerHTML = `
      <div class="lo-section">
        <div class="lo-section-head"><span>PRIMARY</span><span>${LOADOUT_CFG.primaryPoints} PTS · PICK ONE</span></div>
        <div class="lo-options">${primaryOpts}</div>
      </div>
      <div class="lo-section">
        <div class="lo-section-head"><span>SECONDARY</span><span>${LOADOUT_CFG.pistolPoints} PT</span></div>
        <div class="lo-options">${opt('pistol', 'pistol', WEAPONS.pistol.name, `${WEAPONS.pistol.cls} · 15-round mag · 120ms ADS`, `${LOADOUT_CFG.pistolPoints} PT`, l.pistol)}</div>
      </div>
      <div class="lo-section">
        <div class="lo-section-head"><span>LETHAL &amp; TACTICAL</span><span>1 PT EACH</span></div>
        <div class="lo-options">
          ${opt('frag', 'frag', 'FRAG GRENADE', '1.5s fuse · bounce · 6m lethal falloff', '1 PT', l.frag)}
          ${opt('flash', 'flash', 'FLASHBANG', '2.5s peak blind · look-away falloff', '1 PT', l.flash)}
        </div>
      </div>
      <div class="lo-section">
        <div class="lo-section-head"><span>PERKS</span><span>${LOADOUT_CFG.perkPoints} PTS EACH</span></div>
        <div class="lo-options">${perkOpts}</div>
      </div>`;

    const d = WEAPONS[l.primary];
    const rows: [string, string][] = [
      ['DAMAGE', `${d.damage} → ${d.minDamage}`],
      ['HEADSHOT', `×${d.headMult} (${(d.damage * d.headMult).toFixed(1)})`],
      ['BODY TTK · SHOTS', `${ttkMs(d, 10, false)} ms · ${shotsToKill(d, 10, false)}`],
      ['HEADSHOT TTK · SHOTS', `${ttkMs(d, 10, true)} ms · ${shotsToKill(d, 10, true)}`],
      ['FIRE RATE', `${d.rpm} RPM${d.auto ? '' : ' · SEMI'}`],
      ['FALLOFF RANGE', `${d.rangeStart}–${d.rangeEnd} m`],
      ['MAGAZINE · RESERVE', `${d.mag} · ${Math.round(d.reserve * fx.ammoMult)}`],
      ['RELOAD', `${(d.reloadTime * fx.reloadMult).toFixed(2)} s`],
      ['ADS · ZOOM · MOVE', `${Math.round(d.adsTime * 1000)} ms · ×${d.zoom} · ${Math.round(d.adsMove * 100)}%`],
    ];
    $('loadout-stats').innerHTML = rows.map(([k, v]) => `<div class="stat-row"><span>${k}</span><b>${v}</b></div>`).join('')
      + `<div class="stat-desc">${d.desc}</div>`;

    const chosen = PERKS.filter((k) => l.perks.includes(k.id));
    $('loadout-perks').innerHTML = chosen.length
      ? chosen.map((k) => `<div class="pk"><b>${k.name}</b><span>${k.desc}</span></div>`).join('')
      : '<div class="pk"><b>NO PERKS</b><span>2 points each — stack up to four.</span></div>';
  }

  // ---------------- settings ----------------

  renderSettings(): void {
    const s = this.host.settings;
    const rows: string[] = [];
    for (const r of SETTING_ROWS) {
      let control = '';
      if (r.kind === 'range') {
        const v = s[r.key] as number;
        control = `<input type="range" data-set-range="${r.key}" min="${r.min}" max="${r.max}" step="${r.step}" value="${v}" aria-label="${r.label}" />
          <span class="set-val" data-set-val="${r.key}">${r.fmt ? r.fmt(v) : v}</span>`;
      } else if (r.kind === 'toggle') {
        const on = s[r.key] as boolean;
        control = `<button type="button" class="toggle${on ? ' on' : ''}" data-set-toggle="${r.key}" aria-pressed="${on}" aria-label="${r.label}"><i></i></button>`;
      } else {
        control = `<div class="segment segment-sm" role="group" aria-label="${r.label}">${QUALITY_OPTIONS.map((q) =>
          `<button type="button" data-set-quality="${q.value}" class="${s.quality === q.value ? 'active' : ''}">${q.label}</button>`).join('')}</div>`;
      }
      rows.push(`<div class="set-row"><div><span class="set-label">${r.label}</span><span class="set-sub">${r.sub}</span></div><div class="set-control">${control}</div></div>`);
    }
    const list = $('settings-list');
    list.innerHTML = rows.join('');
    for (const input of Array.from(list.querySelectorAll<HTMLInputElement>('input[data-set-range]'))) {
      input.addEventListener('input', () => {
        const key = input.dataset.setRange as keyof Settings;
        const val = parseFloat(input.value);
        (s as unknown as Record<string, number>)[key] = val;
        const def = SETTING_ROWS.find((r) => r.key === key);
        const lab = list.querySelector<HTMLElement>(`[data-set-val="${key}"]`);
        if (lab && def?.fmt) lab.textContent = def.fmt(val);
        this.host.onSettingsChanged(true);
      });
    }
    for (const btn of Array.from(list.querySelectorAll<HTMLButtonElement>('button[data-set-toggle]'))) {
      btn.addEventListener('click', () => {
        const key = btn.dataset.setToggle as keyof Settings;
        (s as unknown as Record<string, boolean>)[key] = !(s[key] as boolean);
        btn.classList.toggle('on', s[key] as boolean);
        btn.setAttribute('aria-pressed', String(s[key]));
        this.host.onUiSound('ui');
        this.host.onSettingsChanged(true);
      });
    }
    for (const btn of Array.from(list.querySelectorAll<HTMLButtonElement>('button[data-set-quality]'))) {
      btn.addEventListener('click', () => {
        s.quality = btn.dataset.setQuality as Quality;
        for (const b of Array.from(list.querySelectorAll<HTMLButtonElement>('button[data-set-quality]'))) {
          b.classList.toggle('active', b === btn);
        }
        this.host.onUiSound('ui');
        this.host.onSettingsChanged(true);
      });
    }
  }

  // ---------------- controls ----------------

  renderControls(): void {
    const kb = this.host.keybinds;
    const html = KEYBIND_ORDER.map((action) => `
      <button type="button" class="kb-row${this.listeningAction === action ? ' listening' : ''}" data-bind="${action}">
        <span>${KEYBIND_LABELS[action]}</span>
        <span class="key">${this.listeningAction === action ? 'PRESS…' : keyLabel(kb[action])}</span>
      </button>`).join('');
    const list = $('keybind-list');
    list.innerHTML = html;
    for (const row of Array.from(list.querySelectorAll<HTMLElement>('[data-bind]'))) {
      row.addEventListener('click', () => {
        this.listeningAction = row.dataset.bind as BindAction;
        this.host.onUiSound('ui');
        this.renderControls();
      });
    }
  }

  private onKeyCapture = (e: KeyboardEvent): void => {
    if (!this.listeningAction || this.current !== 'controls') return;
    e.preventDefault();
    e.stopPropagation();
    const action = this.listeningAction;
    this.listeningAction = null;
    if (e.code === 'Escape') {
      this.renderControls();
      return;
    }
    const kb: Keybinds = { ...this.host.keybinds };
    const prev = kb[action];
    for (const a of KEYBIND_ORDER) {
      if (a !== action && kb[a] === e.code) kb[a] = prev;
    }
    kb[action] = e.code;
    this.host.setKeybinds(kb);
    this.renderControls();
    this.host.onUiSound('ui_confirm');
  };

  // ---------------- pause & result ----------------

  refreshPause(match?: TdmMatch | null): void {
    const el = $('pause-score');
    if (!match) { el.textContent = '—'; return; }
    el.textContent = `${TEAM_NAMES[0]} ${match.scores[0]} — ${match.scores[1]} ${TEAM_NAMES[1]} · ${formatTime(match.timeLeft)} REMAINING · FIRST TO ${match.killsToWin}`;
  }

  refreshResult(match: TdmMatch, playerId: number): void {
    const title = $('result-title');
    const eyebrow = $('result-eyebrow');
    const draw = match.winner === null;
    const won = match.winner === 0;
    title.textContent = draw ? 'DRAW' : won ? 'VICTORY' : 'DEFEAT';
    title.className = draw ? 'draw' : won ? 'win' : 'lose';
    eyebrow.textContent = draw
      ? 'OPERATION COMPLETE // STALEMATE ON RIG 07'
      : won
        ? `OPERATION COMPLETE // ${TEAM_NAMES[0]} HOLDS RIG 07`
        : `OPERATION COMPLETE // ${TEAM_NAMES[1]} TAKES RIG 07`;
    $('result-score').textContent = `${match.scores[0]} — ${match.scores[1]}`;
    $('result-tables').innerHTML = scoreTablesHtml(match, playerId);
  }
}
