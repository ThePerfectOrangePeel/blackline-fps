// Point-buy create-a-class rules (pure).

import type { PerkId, Team } from '../config';
import { PLAYER_CFG } from '../config';
import { WEAPONS, isWeaponId, type WeaponId } from './weapons';

export const LOADOUT_CFG = {
  maxPoints: 10,
  primaryPoints: 2,
  pistolPoints: 1,
  fragPoints: 1,
  flashPoints: 1,
  perkPoints: 2,
  fastReloadMult: 0.7,
  quietHearingMult: 0.5,
  extraAmmoMult: 1.5,
  regenDelaySec: 3,
} as const;

export interface PerkDef {
  id: PerkId;
  name: string;
  desc: string;
}

export const PERKS: readonly PerkDef[] = [
  { id: 'fastReload', name: 'QUICK HANDS', desc: 'Reload 30% faster.' },
  { id: 'quiet', name: 'SILENT TREAD', desc: 'Footsteps are half as loud to enemy bots.' },
  { id: 'extraAmmo', name: 'BANDOLIER', desc: 'Start with 50% more reserve ammunition.' },
  { id: 'regen', name: 'STIM PREP', desc: 'Health regen begins after 3s instead of 5s.' },
];

export const PERK_IDS: readonly PerkId[] = PERKS.map((p) => p.id);

export interface Loadout {
  primary: WeaponId;
  pistol: boolean;
  frag: boolean;
  flash: boolean;
  perks: PerkId[];
}

export function isPerkId(v: unknown): v is PerkId {
  return v === 'fastReload' || v === 'quiet' || v === 'extraAmmo' || v === 'regen';
}

export function loadoutCost(l: Loadout): number {
  let cost = 0;
  if (l.primary === 'ar' || l.primary === 'smg') cost += LOADOUT_CFG.primaryPoints;
  if (l.pistol) cost += LOADOUT_CFG.pistolPoints;
  if (l.frag) cost += LOADOUT_CFG.fragPoints;
  if (l.flash) cost += LOADOUT_CFG.flashPoints;
  cost += new Set(l.perks).size * LOADOUT_CFG.perkPoints;
  return cost;
}

export interface LoadoutValidation {
  ok: boolean;
  cost: number;
  errors: string[];
}

export function validateLoadout(l: Loadout): LoadoutValidation {
  const errors: string[] = [];
  if (l.primary !== 'ar' && l.primary !== 'smg') errors.push('Choose a primary weapon.');
  const unique = Array.from(new Set(l.perks));
  if (unique.some((p) => !isPerkId(p))) errors.push('Unknown perk.');
  const cost = loadoutCost(l);
  if (cost > LOADOUT_CFG.maxPoints) errors.push(`Over budget by ${cost - LOADOUT_CFG.maxPoints}.`);
  return { ok: errors.length === 0, cost, errors };
}

export interface LoadoutEffects {
  reloadMult: number;
  hearingMult: number;
  ammoMult: number;
  regenDelay: number;
  perkSet: ReadonlySet<PerkId>;
}

export function loadoutEffects(l: Loadout): LoadoutEffects {
  const set = new Set<PerkId>(l.perks.filter(isPerkId));
  return {
    reloadMult: set.has('fastReload') ? LOADOUT_CFG.fastReloadMult : 1,
    hearingMult: set.has('quiet') ? LOADOUT_CFG.quietHearingMult : 1,
    ammoMult: set.has('extraAmmo') ? LOADOUT_CFG.extraAmmoMult : 1,
    regenDelay: set.has('regen') ? LOADOUT_CFG.regenDelaySec : PLAYER_CFG.regenDelay,
    perkSet: set,
  };
}

export const DEFAULT_LOADOUT: Loadout = {
  primary: 'ar',
  pistol: true,
  frag: true,
  flash: true,
  perks: ['fastReload', 'extraAmmo'],
};

export function sanitizeLoadout(raw: unknown): Loadout {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Partial<Loadout>;
  const primary: WeaponId = src.primary === 'smg' ? 'smg' : 'ar';
  const out: Loadout = {
    primary,
    pistol: src.pistol !== false,
    frag: src.frag !== false,
    flash: src.flash !== false,
    perks: Array.isArray(src.perks)
      ? Array.from(new Set(src.perks.filter(isPerkId))).slice(0, 4)
      : [...DEFAULT_LOADOUT.perks],
  };
  if (!validateLoadout(out).ok) return { ...DEFAULT_LOADOUT, perks: [...DEFAULT_LOADOUT.perks] };
  return out;
}

/** Ammo loadout applied at spawn/respawn. */
export function spawnAmmo(l: Loadout, effects: LoadoutEffects): { mag: number; reserve: number } {
  const def = WEAPONS[l.primary];
  return { mag: def.mag, reserve: Math.round(def.reserve * effects.ammoMult) };
}

/** Bot weapon kits by role index (not player-facing). */
export function botWeapon(team: Team, slot: number): WeaponId {
  if (team === 0) return (['smg', 'ar', 'smg'] as WeaponId[])[slot % 3];
  return (['ar', 'smg', 'ar', 'smg'] as WeaponId[])[slot % 4];
}
