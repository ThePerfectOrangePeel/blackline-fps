// Persistent settings, keybinds and loadout (localStorage, defensive).

import type { Difficulty, Quality } from '../config';
import { FOV_CFG, SENS_CFG } from '../config';
import {
  DEFAULT_LOADOUT, sanitizeLoadout, validateLoadout, type Loadout,
} from '../sim/loadout';

export interface Settings {
  sensitivity: number;
  fov: number;
  master: number;
  music: number;
  sfx: number;
  quality: Quality;
  reduceShake: boolean;
  reduceFlash: boolean;
  invertY: boolean;
  autoFire: boolean;
  touchOpacity: number;
  difficulty: Difficulty;
  showFps: boolean;
}

export interface Keybinds {
  forward: string;
  back: string;
  left: string;
  right: string;
  jump: string;
  sprint: string;
  crouch: string;
  reload: string;
  swap: string;
  frag: string;
  flash: string;
  streak: string;
  scoreboard: string;
}

export type BindAction = keyof Keybinds;

export const KEYBIND_LABELS: Record<BindAction, string> = {
  forward: 'Move forward', back: 'Move back', left: 'Strafe left', right: 'Strafe right',
  jump: 'Jump', sprint: 'Sprint', crouch: 'Crouch', reload: 'Reload', swap: 'Swap weapon',
  frag: 'Throw frag', flash: 'Throw flash', streak: 'Activate scorestreak', scoreboard: 'Scoreboard',
};

export const DEFAULT_KEYBINDS: Keybinds = {
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD',
  jump: 'Space', sprint: 'ShiftLeft', crouch: 'KeyC', reload: 'KeyR',
  swap: 'KeyQ', frag: 'KeyG', flash: 'KeyF', streak: 'KeyX', scoreboard: 'Tab',
};

export const KEYBIND_ORDER: BindAction[] = [
  'forward', 'back', 'left', 'right', 'jump', 'sprint', 'crouch', 'reload', 'swap', 'frag', 'flash', 'streak', 'scoreboard',
];

export function keyLabel(code: string): string {
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  const map: Record<string, string> = {
    Space: 'SPACE', ShiftLeft: 'L-SHIFT', ShiftRight: 'R-SHIFT', ControlLeft: 'L-CTRL', ControlRight: 'R-CTRL',
    Tab: 'TAB', Escape: 'ESC', AltLeft: 'L-ALT', CapsLock: 'CAPS', ArrowUp: 'UP', ArrowDown: 'DOWN', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT',
  };
  return map[code] ?? code.toUpperCase();
}

function detectQuality(): Quality {
  try {
    if (window.matchMedia('(pointer: coarse)').matches) return 'low';
  } catch { /* noop */ }
  return 'high';
}

export function defaultSettings(): Settings {
  return {
    sensitivity: SENS_CFG.default,
    fov: FOV_CFG.default,
    master: 0.8,
    music: 0.45,
    sfx: 0.85,
    quality: detectQuality(),
    reduceShake: false,
    reduceFlash: false,
    invertY: false,
    autoFire: false,
    touchOpacity: 0.72,
    difficulty: 'regular',
    showFps: false,
  };
}

const KEY_SETTINGS = 'blackline.settings.v1';
const KEY_BINDS = 'blackline.keybinds.v1';
const KEY_LOADOUT = 'blackline.loadout.v1';
const KEY_TOUCH = 'blackline.touch.v1';

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* storage disabled */ }
}

export function loadSettings(): Settings {
  const d = defaultSettings();
  const raw = readJson(KEY_SETTINGS) as Partial<Settings> | null;
  if (!raw || typeof raw !== 'object') return d;
  const num = (v: unknown, lo: number, hi: number, fb: number): number =>
    typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fb;
  return {
    sensitivity: num(raw.sensitivity, SENS_CFG.min, SENS_CFG.max, d.sensitivity),
    fov: num(raw.fov, FOV_CFG.min, FOV_CFG.max, d.fov),
    master: num(raw.master, 0, 1, d.master),
    music: num(raw.music, 0, 1, d.music),
    sfx: num(raw.sfx, 0, 1, d.sfx),
    quality: raw.quality === 'low' || raw.quality === 'medium' || raw.quality === 'high' ? raw.quality : d.quality,
    reduceShake: typeof raw.reduceShake === 'boolean' ? raw.reduceShake : d.reduceShake,
    reduceFlash: typeof raw.reduceFlash === 'boolean' ? raw.reduceFlash : d.reduceFlash,
    invertY: typeof raw.invertY === 'boolean' ? raw.invertY : d.invertY,
    autoFire: typeof raw.autoFire === 'boolean' ? raw.autoFire : d.autoFire,
    touchOpacity: num(raw.touchOpacity, 0.25, 1, d.touchOpacity),
    difficulty: raw.difficulty === 'rookie' || raw.difficulty === 'regular' || raw.difficulty === 'veteran' ? raw.difficulty : d.difficulty,
    showFps: typeof raw.showFps === 'boolean' ? raw.showFps : d.showFps,
  };
}

export function saveSettings(s: Settings): void {
  writeJson(KEY_SETTINGS, s);
}

export function loadKeybinds(): Keybinds {
  const raw = readJson(KEY_BINDS) as Partial<Keybinds> | null;
  const out = { ...DEFAULT_KEYBINDS };
  if (raw && typeof raw === 'object') {
    for (const k of KEYBIND_ORDER) {
      const v = raw[k];
      if (typeof v === 'string' && v.length > 0 && v.length < 32) out[k] = v;
    }
  }
  return out;
}

export function saveKeybinds(k: Keybinds): void {
  writeJson(KEY_BINDS, k);
}

export function loadLoadout(): Loadout {
  return sanitizeLoadout(readJson(KEY_LOADOUT));
}

export function saveLoadout(l: Loadout): void {
  writeJson(KEY_LOADOUT, validateLoadout(l).ok ? l : DEFAULT_LOADOUT);
}

export interface TouchLayout {
  stickX: number;
  stickY: number;
  fireX: number;
  fireY: number;
  scale: number;
}

export const DEFAULT_TOUCH_LAYOUT: TouchLayout = { stickX: 0, stickY: 0, fireX: 0, fireY: 0, scale: 1 };

export function loadTouchLayout(): TouchLayout {
  const raw = readJson(KEY_TOUCH) as Partial<TouchLayout> | null;
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_TOUCH_LAYOUT };
  const n = (v: unknown, fb: number) => (typeof v === 'number' && Number.isFinite(v) ? v : fb);
  return {
    stickX: Math.min(160, Math.max(-160, n(raw.stickX, 0))),
    stickY: Math.min(120, Math.max(-120, n(raw.stickY, 0))),
    fireX: Math.min(160, Math.max(-160, n(raw.fireX, 0))),
    fireY: Math.min(120, Math.max(-120, n(raw.fireY, 0))),
    scale: Math.min(1.35, Math.max(0.7, n(raw.scale, 1))),
  };
}

export function saveTouchLayout(l: TouchLayout): void {
  writeJson(KEY_TOUCH, l);
}
