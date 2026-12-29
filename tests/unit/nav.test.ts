import { describe, expect, it } from 'vitest';
import { MAP_BOXES, ROLE_WAYPOINTS, SPAWNS } from '../../src/sim/mapData';
import {
  NAV_LAYERS, buildNav, cellCenterX, cellCenterZ, cellOf, findPath, floodCount, isWalkable, nearestWalkable,
  nodeIndex, MinHeap, NAV_H, NAV_W,
} from '../../src/sim/nav';

const nav = buildNav(MAP_BOXES);
const LAYER = NAV_W * NAV_H;

function walkableCount(layer: number): number {
  let n = 0;
  for (let k = 0; k < LAYER; k++) if (nav.walk[layer * LAYER + k]) n++;
  return n;
}

describe('Rig 07 navigation grid', () => {
  it('builds a 70x46 two-layer grid with the catwalk on layer 1', () => {
    expect(NAV_LAYERS).toBe(2);
    expect(nav.walk.length).toBe(LAYER * 2);
    expect(walkableCount(0)).toBeGreaterThan(2400);
    // Catwalk 4 x 28 cells, minus the two 1m barriers that each block 2 cells.
    expect(walkableCount(1)).toBe(4 * 28 - 4);
  });

  it('is fully connected across both layers from the south spawn', () => {
    const s = cellOf(0, 19.5);
    expect(isWalkable(nav, s.i, s.j, 0)).toBe(true);
    const total = walkableCount(0) + walkableCount(1);
    expect(floodCount(nav, s.i, s.j, 0)).toBe(total);
  });

  it('links ramps with ground <-> catwalk portals', () => {
    let directed = 0;
    for (const list of nav.portals.values()) directed += list.length;
    expect(directed).toBe(16); // 4 columns x 2 ramps, both directions
    const base = nodeIndex(49, 43, 0); // x=14.5, z=20.5 (south ramp foot)
    const top = nodeIndex(49, 36, 1); // x=14.5, z=13.5 (catwalk south end)
    expect(nav.portals.get(base)?.some((e) => e.to === top)).toBe(true);
    expect(nav.portals.get(top)?.some((e) => e.to === base)).toBe(true);
    const nBase = nodeIndex(49, 2, 0);
    const nTop = nodeIndex(49, 9, 1);
    expect(nav.portals.get(nBase)?.some((e) => e.to === nTop)).toBe(true);
  });

  it('finds a ground path across the map through both lanes', () => {
    const path = findPath(nav, 0, 19.5, 0, 0, -19.5, 0);
    expect(path).not.toBeNull();
    expect(path!.length).toBeGreaterThan(30);
    expect(path!.every((n) => n.layer === 0)).toBe(true);
    const last = path![path!.length - 1];
    expect(Math.abs(last.x - 0.5)).toBeLessThanOrEqual(1);
    expect(Math.abs(last.z - -19.5)).toBeLessThanOrEqual(1.5);
    for (const n of path!) expect(isWalkable(nav, n.i, n.j, n.layer)).toBe(true);
  });

  it('routes to the catwalk using a ramp portal', () => {
    const path = findPath(nav, 0, 19.5, 0, 14.5, 0.5, 1);
    expect(path).not.toBeNull();
    const layers = path!.map((n) => n.layer);
    expect(layers).toContain(1);
    let portalAt = -1;
    for (let k = 1; k < path!.length; k++) {
      if (path![k].layer !== path![k - 1].layer) { portalAt = k; break; }
    }
    expect(portalAt).toBeGreaterThan(0);
    const from = nodeIndex(path![portalAt - 1].i, path![portalAt - 1].j, path![portalAt - 1].layer);
    const to = nodeIndex(path![portalAt].i, path![portalAt].j, path![portalAt].layer);
    expect(nav.portals.get(from)?.some((e) => e.to === to)).toBe(true);
    const last = path![path!.length - 1];
    expect(last.layer).toBe(1);
    expect(last.y).toBeCloseTo(3.2, 6);
  });

  it('reaches every role waypoint from both spawns', () => {
    for (const team of [0, 1]) {
      const spawn = SPAWNS[team][0];
      for (const role of ['assault', 'flank', 'east', 'overwatch'] as const) {
        for (const wp of ROLE_WAYPOINTS[role]) {
          const path = findPath(nav, spawn.x, spawn.z, 0, wp.x, wp.z, wp.layer);
          expect(path, `${role} ${wp.x},${wp.z}`).not.toBeNull();
          expect(path!.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('keeps walkable path nodes adjacent or portal-linked', () => {
    const path = findPath(nav, -3.5, 19.5, 0, 14.5, -10.5, 1);
    expect(path).not.toBeNull();
    for (let k = 1; k < path!.length; k++) {
      const a = path![k - 1];
      const b = path![k];
      if (a.layer === b.layer) {
        expect(Math.max(Math.abs(a.i - b.i), Math.abs(a.j - b.j))).toBe(1);
      } else {
        const from = nodeIndex(a.i, a.j, a.layer);
        const to = nodeIndex(b.i, b.j, b.layer);
        expect(nav.portals.get(from)?.some((e) => e.to === to)).toBe(true);
      }
    }
  });

  it('finds walkable cells near blocked positions and reports blocked interiors', () => {
    // Inside the holo-table footprint the cell is blocked; the nearest walkable is adjacent.
    const nw = nearestWalkable(nav, 0, 0, 0);
    expect(nw).not.toBeNull();
    expect(isWalkable(nav, nw!.i, nw!.j, 0)).toBe(true);
    // Cell centres line up with the world grid.
    expect(cellCenterX(0)).toBe(-34.5);
    expect(cellCenterZ(0)).toBe(-22.5);
    // Container W1 blocks the ground grid at (-27, -11.7).
    const c = cellOf(-27, -11.7);
    expect(isWalkable(nav, c.i, c.j, 0)).toBe(false);
    // The ramp footprint blocks ground cells mid-slope.
    const ramp = cellOf(14, 17.5);
    expect(isWalkable(nav, ramp.i, ramp.j, 0)).toBe(false);
    // But the foot row is walkable and the top cell lives on layer 1.
    const foot = cellOf(14, 20.5);
    expect(isWalkable(nav, foot.i, foot.j, 0)).toBe(true);
    const top = cellOf(14, 13.5);
    expect(isWalkable(nav, top.i, top.j, 1)).toBe(true);
  });

  it('binary heap pops in ascending order', () => {
    const heap = new MinHeap();
    const vals = [5, 1, 9, 3, 7, 2, 8, 4, 6, 0];
    vals.forEach((v) => heap.push(v, v));
    const out: number[] = [];
    while (heap.size > 0) out.push(heap.pop());
    expect(out).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });
});
