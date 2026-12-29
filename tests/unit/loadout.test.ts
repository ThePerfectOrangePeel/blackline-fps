import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOADOUT, LOADOUT_CFG, loadoutCost, loadoutEffects, sanitizeLoadout, spawnAmmo, validateLoadout,
  type Loadout,
} from '../../src/sim/loadout';
import { WEAPONS } from '../../src/sim/weapons';

describe('point-buy loadout', () => {
  it('default loadout fits the 10-point cap with 1 unspent point', () => {
    expect(loadoutCost(DEFAULT_LOADOUT)).toBe(9);
    expect(validateLoadout(DEFAULT_LOADOUT).ok).toBe(true);
    expect(LOADOUT_CFG.maxPoints).toBe(10);
  });

  it('rejects an over-budget class (all perks + full kit = 13)', () => {
    const heavy: Loadout = {
      primary: 'ar', pistol: true, frag: true, flash: true,
      perks: ['fastReload', 'quiet', 'extraAmmo', 'regen'],
    };
    expect(loadoutCost(heavy)).toBe(13);
    const v = validateLoadout(heavy);
    expect(v.ok).toBe(false);
    expect(v.errors.join(' ')).toMatch(/Over budget/);
  });

  it('allows all four perks + primary exactly at 10 points', () => {
    const allPerks: Loadout = {
      primary: 'smg', pistol: false, frag: false, flash: false,
      perks: ['fastReload', 'quiet', 'extraAmmo', 'regen'],
    };
    expect(loadoutCost(allPerks)).toBe(10);
    expect(validateLoadout(allPerks).ok).toBe(true);
  });

  it('requires a primary', () => {
    const broken = { primary: 'pistol', pistol: true, frag: false, flash: false, perks: [] } as unknown as Loadout;
    expect(validateLoadout(broken).ok).toBe(false);
  });

  it('applies the four perk effects', () => {
    const fx = loadoutEffects({
      primary: 'ar', pistol: false, frag: false, flash: false,
      perks: ['fastReload', 'quiet', 'extraAmmo', 'regen'],
    });
    expect(fx.reloadMult).toBeCloseTo(0.7, 6);
    expect(fx.hearingMult).toBeCloseTo(0.5, 6);
    expect(fx.ammoMult).toBeCloseTo(1.5, 6);
    expect(fx.regenDelay).toBe(3);
    const base = loadoutEffects({ primary: 'ar', pistol: false, frag: false, flash: false, perks: [] });
    expect(base.regenDelay).toBe(5);
    expect(base.ammoMult).toBe(1);
  });

  it('extra ammo multiplies reserve rounds', () => {
    const fx = loadoutEffects({ primary: 'ar', pistol: false, frag: false, flash: false, perks: ['extraAmmo'] });
    const ammo = spawnAmmo({ primary: 'ar', pistol: false, frag: false, flash: false, perks: ['extraAmmo'] }, fx);
    expect(ammo.mag).toBe(WEAPONS.ar.mag);
    expect(ammo.reserve).toBe(Math.round(WEAPONS.ar.reserve * 1.5));
  });

  it('sanitizes corrupt persisted loadouts', () => {
    const clean = sanitizeLoadout({ primary: 'railgun', perks: ['nope', 'quiet', 'quiet'], pistol: 'yes' });
    expect(clean.primary).toBe('ar');
    expect(clean.perks).toEqual(['quiet']);
    expect(validateLoadout(clean).ok).toBe(true);
  });
});
