import { describe, expect, it } from 'vitest';
import {
  WEAPONS, damageAtRange, fireInterval, recoilFor, shotsToKill, spreadFor, ttkMs,
} from '../../src/sim/weapons';

describe('weapon tuning', () => {
  it('AR is a 4-shot kill at 600rpm / 300ms inside its range', () => {
    const ar = WEAPONS.ar;
    expect(shotsToKill(ar, 10, false)).toBe(4);
    expect(ttkMs(ar, 10, false)).toBeCloseTo(300, 5);
    expect(fireInterval(ar)).toBeCloseTo(0.1, 6);
    expect(shotsToKill(ar, 10, true)).toBe(3);
    expect(damageAtRange(ar, 56)).toBe(18);
  });

  it('SMG is a 5-shot / 267ms kill inside 12m with steep falloff', () => {
    const smg = WEAPONS.smg;
    expect(shotsToKill(smg, 12, false)).toBe(5);
    expect(ttkMs(smg, 12, false)).toBeCloseTo(266.67, 1);
    expect(damageAtRange(smg, 20)).toBeCloseTo(14.5, 5);
    expect(damageAtRange(smg, 28)).toBe(9);
    expect(shotsToKill(smg, 20, false)).toBe(7);
    expect(shotsToKill(smg, 30, false)).toBe(12);
    expect(ttkMs(smg, 12, false)).toBeLessThan(ttkMs(WEAPONS.ar, 10, false));
  });

  it('pistol is a 15-round semi-auto with 3 body / 2 headshot kills and the fastest ADS', () => {
    const p = WEAPONS.pistol;
    expect(p.mag).toBe(15);
    expect(p.auto).toBe(false);
    expect(shotsToKill(p, 5, false)).toBe(3);
    expect(shotsToKill(p, 5, true)).toBe(2);
    expect(p.adsTime).toBeLessThan(WEAPONS.smg.adsTime);
    expect(WEAPONS.smg.adsTime).toBeLessThan(WEAPONS.ar.adsTime);
  });

  it('ADS tightens spread and slows movement; SMG ADS is faster than AR ADS', () => {
    const ar = WEAPONS.ar;
    expect(spreadFor(ar, 1, 0, true, 0)).toBeLessThan(spreadFor(ar, 0, 0, true, 0));
    expect(spreadFor(ar, 0.5, 1, false, 1)).toBeGreaterThan(spreadFor(ar, 0.5, 0, true, 0));
    expect(ar.adsMove).toBeLessThan(1);
    expect(WEAPONS.smg.adsTime).toBeLessThan(ar.adsTime);
    expect(ar.zoom).toBeLessThan(1);
  });

  it('recoil is a deterministic pattern, damped while aiming', () => {
    const ar = WEAPONS.ar;
    const a = recoilFor(ar, 0, 0);
    const b = recoilFor(ar, 1, 0);
    expect(a.pitch).toBeGreaterThan(0);
    expect(a.yaw).not.toBe(b.yaw);
    const ads = recoilFor(ar, 0, 1);
    expect(ads.pitch).toBeLessThan(a.pitch);
    expect(recoilFor(ar, 10, 0).yaw).toBeCloseTo(recoilFor(ar, 0, 0).yaw, 9);
  });
});
