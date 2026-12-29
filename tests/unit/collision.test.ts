import { describe, expect, it } from 'vitest';
import { groundHeightAt, moveHorizontal, rampHeightAt, resolvePenetration } from '../../src/sim/collision';
import { MAP_BOXES, RAMPS } from '../../src/sim/mapData';

const boxes = MAP_BOXES;
const ramps = RAMPS;

describe('character collision', () => {
  it('ramp surfaces are linear between their ends', () => {
    const south = ramps[0];
    expect(rampHeightAt(south, 14, 14)).toBeCloseTo(3.2, 6);
    expect(rampHeightAt(south, 14, 17)).toBeCloseTo(1.6, 6);
    expect(rampHeightAt(south, 14, 20)).toBeCloseTo(0, 6);
    expect(rampHeightAt(south, 10, 17)).toBeNull();
    const north = ramps[1];
    expect(rampHeightAt(north, 14, -20)).toBeCloseTo(0, 6);
    expect(rampHeightAt(north, 14, -17)).toBeCloseTo(1.6, 6);
    expect(rampHeightAt(north, 14, -14)).toBeCloseTo(3.2, 6);
  });

  it('ground height respects reachability (step height)', () => {
    // Standing on the ramp at mid-slope
    expect(groundHeightAt(14, 17, 1.6, boxes, ramps)).toBeCloseTo(1.6, 6);
    // At deck level under the foot the ramp is not reachable from y=0 at this xz (it is 1.6 above)
    expect(groundHeightAt(14, 17, 0, boxes, ramps)).toBe(0);
    // Catwalk deck top
    expect(groundHeightAt(14, 0, 3.2, boxes, ramps)).toBeCloseTo(3.2, 6);
    expect(groundHeightAt(14, 0, 0, boxes, ramps)).toBe(0);
    // Low barrier top is not a step from the floor
    expect(groundHeightAt(-3, -11.6, 0, boxes, ramps)).toBe(0);
    expect(groundHeightAt(-3, -11.6, 1.05, boxes, ramps)).toBeCloseTo(1.05, 6);
  });

  it('horizontal movement is blocked by walls and containers', () => {
    // Interior east wall at x 5.6..6.0: walking east from (5, z=0) stops before 5.6 - radius.
    const wall = moveHorizontal(5, 0, 0, 2, 0, 0.38, 1.8, 0.55, boxes, ramps);
    expect(wall.hitX).toBe(true);
    expect(wall.x).toBeLessThanOrEqual(5.6 - 0.38 + 1e-6);
    // Container W1 at x -30..-24, z -13..-10.4
    const c = moveHorizontal(-22, 0, -11.7, -5, 0, 0.38, 1.8, 0.55, boxes, ramps);
    expect(c.hitX).toBe(true);
    expect(c.x).toBeGreaterThanOrEqual(-24 + 0.38 - 1e-6);
    // Low barrier (1.05m) blocks at floor level
    const b = moveHorizontal(-3, 0, -10, 0, -3, 0.38, 1.8, 0.55, boxes, ramps);
    expect(b.hitZ).toBe(true);
    expect(b.z).toBeGreaterThanOrEqual(-11.3 + 0.38 - 1e-6);
  });

  it('walking onto the ramp from its foot is allowed, from the side is blocked higher up', () => {
    // From the foot cell heading north up the south ramp
    const on = moveHorizontal(14.5, 0, 20.4, 0, -0.3, 0.38, 1.8, 0.55, boxes, ramps);
    expect(on.hitZ).toBe(false);
    expect(on.z).toBeCloseTo(20.1, 5);
    // From the west at ground level, the ramp at z=17 is 1.6m high -> solid from the side
    const side = moveHorizontal(11.5, 0, 17, 1, 0, 0.38, 1.8, 0.55, boxes, ramps);
    expect(side.hitX).toBe(true);
    expect(side.x).toBeLessThanOrEqual(12 + 0.38 - 1e-6 + 0.4);
    // From the west at deck height (on the catwalk) moving onto the top of the ramp is fine
    const top = moveHorizontal(12.5, 3.2, 12.5, 0, 2.0, 0.38, 1.8, 0.55, boxes, ramps);
    expect(top.hitZ).toBe(false);
  });

  it('resolves spawn penetration out of obstacles', () => {
    const r = resolvePenetration(-27, -11.7, 0.38, boxes);
    const inside = r.x > -30 && r.x < -24 && r.z > -13 && r.z < -10.4;
    expect(inside).toBe(false);
  });
});
