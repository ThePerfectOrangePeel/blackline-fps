import { describe, expect, it } from 'vitest';
import {
  rayAABB, rayCapsule, raySphere, resolveShot, segmentClear, type AABB, type ShotTarget,
} from '../../src/sim/ballistics';

const wall: AABB = { minX: -2, maxX: 2, minY: 0, maxY: 3, minZ: -5, maxZ: -4 };

function target(over: Partial<ShotTarget> = {}): ShotTarget {
  return {
    id: 1, team: 1, x: 0, y: 0, z: -10, headY: 1.62, bodyTop: 1.25, bodyR: 0.3, headR: 0.155, alive: true, ...over,
  };
}

describe('hitscan primitives', () => {
  it('ray vs AABB returns entry distance and face normal', () => {
    const h = rayAABB(0, 1, 0, 0, 0, -1, wall, 100);
    expect(h).not.toBeNull();
    expect(h!.t).toBeCloseTo(4, 6);
    expect(h!.nz).toBe(1);
    expect(rayAABB(10, 1, 0, 0, 0, -1, wall, 100)).toBeNull();
    // Behind the origin is not a hit (tmin starts at 0)
    const back = rayAABB(0, 1, -10, 0, 0, -1, wall, 100);
    expect(back).toBeNull();
  });

  it('ray vs sphere / capsule', () => {
    expect(raySphere(0, 0, 0, 0, 0, -1, 0, 0, -5, 0.5, 100)).toBeCloseTo(4.5, 6);
    expect(raySphere(0, 0, 0, 0, 0, -1, 0, 3, -5, 0.5, 100)).toBe(-1);
    const cap = rayCapsule(0, 0.5, 0, 0, 0, -1, 0, 0, -5, 0, 1, -5, 0.3, 100);
    expect(cap).toBeCloseTo(4.7, 6);
    const miss = rayCapsule(1, 0.5, 0, 0, 0, -1, 0, 0, -5, 0, 1, -5, 0.3, 100);
    expect(miss).toBe(-1);
    const capped = rayCapsule(0, 1.2, 0, 0, 0, -1, 0, 0, -5, 0, 1, -5, 0.3, 100);
    expect(capped).toBeCloseTo(5 - Math.sqrt(0.3 * 0.3 - 0.2 * 0.2), 6);
    const aboveCap = rayCapsule(0, 2.2, 0, 0, 0, -1, 0, 0, -5, 0, 1, -5, 0.3, 100);
    expect(aboveCap).toBe(-1);
  });

  it('credits headshots at 1.5x and body shots separately', () => {
    const tg = target();
    const head = resolveShot(0, 1.62, 0, 0, 0, -1, 100, [], [tg], 0, 0);
    expect(head.kind).toBe('actor');
    expect(head.head).toBe(true);
    expect(head.targetId).toBe(1);
    expect(head.t).toBeCloseTo(10 - 0.155, 5);

    const chest = resolveShot(0, 1.1, 0, 0, 0, -1, 100, [], [tg], 0, 0);
    expect(chest.kind).toBe('actor');
    expect(chest.head).toBe(false);
    expect(chest.t).toBeCloseTo(10 - 0.3, 5);

    const leg = resolveShot(0, 0.35, 0, 0, 0, -1, 100, [], [tg], 0, 0);
    expect(leg.kind).toBe('actor');
    expect(leg.head).toBe(false);

    const miss = resolveShot(1.0, 1.0, 0, 0, 0, -1, 100, [], [tg], 0, 0);
    expect(miss.kind).toBe('none');
  });

  it('checks the head sphere post-occlusion', () => {
    const tg = target({ z: -10 });
    const blockingHead: AABB = { minX: -1, maxX: 1, minY: 1.0, maxY: 1.5, minZ: -5, maxZ: -4.9 };
    const head = resolveShot(0, 1.62, 0, 0, 0, -1, 100, [blockingHead], [tg], 0, 0);
    expect(head.kind).toBe('actor');
    expect(head.head).toBe(true);

    const lowWall: AABB = { minX: -1, maxX: 1, minY: 0, maxY: 1.7, minZ: -5, maxZ: -4.9 };
    const occluded = resolveShot(0, 1.62, 0, 0, 0, -1, 100, [lowWall], [tg], 0, 0);
    expect(occluded.kind).toBe('world');
    expect(occluded.t).toBeCloseTo(4.9, 5);
    expect(occluded.nz).toBe(1);
  });

  it('ignores friendlies, the shooter and dead targets', () => {
    const tg = target();
    expect(resolveShot(0, 1.1, 0, 0, -0.0, -1, 100, [], [tg], 1, 0).kind).toBe('none'); // same team
    expect(resolveShot(0, 1.1, 0, 0, 0, -1, 100, [], [tg], 0, 1).kind).toBe('none'); // self
    const dead = target({ alive: false });
    expect(resolveShot(0, 1.1, 0, 0, 0, -1, 100, [], [dead], 0, 0).kind).toBe('none');
  });

  it('segmentClear detects blocking geometry', () => {
    expect(segmentClear(0, 1, 0, 0, 1, -10, [wall])).toBe(false);
    expect(segmentClear(0, 5, 0, 0, 5, -10, [wall])).toBe(true);
    expect(segmentClear(5, 1, 0, 0, 1, -10, [wall])).toBe(true);
  });
});
