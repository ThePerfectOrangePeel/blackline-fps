import { describe, expect, it } from 'vitest';
import { STREAK_CFG } from '../../src/config';
import { StreakTracker } from '../../src/sim/scoring';

describe('scorestreaks', () => {
  it('awards 100 per kill, +25 for headshots and 50 per assist', () => {
    const t = new StreakTracker();
    t.addKill(false);
    expect(t.points).toBe(100);
    t.addKill(true);
    expect(t.points).toBe(225);
    t.addAssist();
    expect(t.points).toBe(275);
  });

  it('queues UAV at 500 and SkyEye at 900 once per life', () => {
    const t = new StreakTracker();
    const earned: string[] = [];
    for (let i = 0; i < 9; i++) earned.push(...t.addKill(false));
    expect(t.points).toBe(900);
    expect(earned).toEqual(['uav', 'skyeye']);
    expect(t.queue).toEqual(['uav', 'skyeye']);
    for (let i = 0; i < 4; i++) earned.push(...t.addKill(false));
    expect(earned.length).toBe(2);
    expect(STREAK_CFG.uavThreshold).toBe(500);
    expect(STREAK_CFG.skyeyeThreshold).toBe(900);
  });

  it('resets progress on death but keeps earned streaks', () => {
    const t = new StreakTracker();
    for (let i = 0; i < 5; i++) t.addKill(false);
    t.onDeath();
    expect(t.points).toBe(0);
    expect(t.queue).toEqual(['uav']);
    const after = t.addPoints(500);
    expect(after).toEqual(['uav']);
    expect(t.queue).toEqual(['uav', 'uav']);
  });

  it('activates from the queue, never stacks while active, and reveals on schedule', () => {
    const t = new StreakTracker();
    for (let i = 0; i < 9; i++) t.addKill(false);
    expect(t.activate(10)).toBe('uav');
    expect(t.active?.id).toBe('uav');
    expect(t.active?.endsAt).toBeCloseTo(10 + STREAK_CFG.uavDuration, 6);
    expect(t.activate(10.5)).toBeNull(); // no stacking while active
    expect(t.queue).toEqual(['skyeye']);

    expect(t.tick(11.9).sweep).toBe(false);
    const s1 = t.tick(12);
    expect(s1.sweep).toBe(true);
    expect(t.revealUntil).toBeCloseTo(12 + STREAK_CFG.uavSweepReveal, 6);
    expect(t.tick(12.5).sweep).toBe(false);
    expect(t.tick(14).sweep).toBe(true);
    expect(t.tick(16).sweep).toBe(true);
    const end = t.tick(18);
    expect(end.ended).toBe('uav');
    expect(t.active).toBeNull();

    expect(t.activate(18)).toBe('skyeye');
    expect(t.revealUntil).toBeCloseTo(18 + STREAK_CFG.skyeyeDuration, 6);
    expect(t.tick(27.9).ended).toBeNull();
    expect(t.tick(28).ended).toBe('skyeye');
    expect(t.revealUntil).toBeCloseTo(28, 6);
    expect(t.activate(29)).toBeNull();
  });

  it('tracks progress toward each threshold', () => {
    const t = new StreakTracker();
    t.addPoints(250);
    expect(t.progressTo('uav')).toBeCloseTo(0.5, 6);
    expect(t.progressTo('skyeye')).toBeCloseTo(250 / 900, 6);
  });
});
