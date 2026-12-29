// Scorestreak economy: points, thresholds, queueing, activation, reveal windows (pure, deterministic).

import { STREAK_CFG, type StreakId } from '../config';

export interface ActiveStreak {
  id: StreakId;
  startedAt: number;
  endsAt: number;
  nextSweepAt: number;
}

export interface StreakTick {
  sweep: boolean;
  ended: StreakId | null;
}

export function streakDuration(id: StreakId): number {
  return id === 'uav' ? STREAK_CFG.uavDuration : STREAK_CFG.skyeyeDuration;
}

export function streakLabel(id: StreakId): string {
  return id === 'uav' ? 'UAV · ARGUS' : 'SKYEYE';
}

export class StreakTracker {
  /** Points accumulated in the current life. */
  points = 0;
  earnedUav = false;
  earnedSkyeye = false;
  queue: StreakId[] = [];
  active: ActiveStreak | null = null;
  /** While `now < revealUntil`, the owning team sees enemies on the minimap. */
  revealUntil = -1;
  totalEarned: StreakId[] = [];

  addKill(headshot: boolean): StreakId[] {
    return this.addPoints(STREAK_CFG.kill + (headshot ? STREAK_CFG.headshotBonus : 0));
  }

  addAssist(): StreakId[] {
    return this.addPoints(STREAK_CFG.assist);
  }

  addPoints(pts: number): StreakId[] {
    const earned: StreakId[] = [];
    this.points += pts;
    if (!this.earnedUav && this.points >= STREAK_CFG.uavThreshold) {
      this.earnedUav = true;
      this.queue.push('uav');
      this.totalEarned.push('uav');
      earned.push('uav');
    }
    if (!this.earnedSkyeye && this.points >= STREAK_CFG.skyeyeThreshold) {
      this.earnedSkyeye = true;
      this.queue.push('skyeye');
      this.totalEarned.push('skyeye');
      earned.push('skyeye');
    }
    return earned;
  }

  /** Death resets streak progress and earned flags; queued / active streaks are kept. */
  onDeath(): void {
    this.points = 0;
    this.earnedUav = false;
    this.earnedSkyeye = false;
  }

  /** No stacking while a streak is active: activation only succeeds when idle. */
  canActivate(): boolean {
    return this.active === null && this.queue.length > 0;
  }

  activate(now: number): StreakId | null {
    if (!this.canActivate()) return null;
    const id = this.queue.shift() as StreakId;
    const dur = streakDuration(id);
    this.active = {
      id,
      startedAt: now,
      endsAt: now + dur,
      nextSweepAt: id === 'uav' ? now + STREAK_CFG.uavSweepInterval : Infinity,
    };
    if (id === 'skyeye') this.revealUntil = now + dur;
    return id;
  }

  /** Advance active streak timers; returns sweep/end events for the tick. */
  tick(now: number): StreakTick {
    const ev: StreakTick = { sweep: false, ended: null };
    const a = this.active;
    if (!a) return ev;
    if (a.id === 'uav' && now >= a.nextSweepAt && now < a.endsAt) {
      ev.sweep = true;
      a.nextSweepAt += STREAK_CFG.uavSweepInterval;
      this.revealUntil = Math.max(this.revealUntil, now + STREAK_CFG.uavSweepReveal);
    }
    if (now >= a.endsAt) {
      ev.ended = a.id;
      this.active = null;
    }
    return ev;
  }

  progressTo(id: StreakId): number {
    const th = id === 'uav' ? STREAK_CFG.uavThreshold : STREAK_CFG.skyeyeThreshold;
    return Math.min(1, this.points / th);
  }

  reset(): void {
    this.points = 0;
    this.earnedUav = false;
    this.earnedSkyeye = false;
    this.queue = [];
    this.active = null;
    this.revealUntil = -1;
    this.totalEarned = [];
  }
}
