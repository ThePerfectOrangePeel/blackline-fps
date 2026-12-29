// Two-layer 1.0m navigation grid + binary-heap A* (pure, deterministic).
// Layer 0 = ground deck. Layer 1 = elevated catwalk (y = 3.2m), joined by ramp portals.

import type { AABB } from './ballistics';
import { CATWALK_RECT, MAP_CFG, RAMPS, type MapBox } from './mapData';

export const NAV_W = MAP_CFG.sizeX;
export const NAV_H = MAP_CFG.sizeZ;
export const NAV_LAYERS = 2;
const LAYER_SIZE = NAV_W * NAV_H;

export interface PortalEdge {
  to: number;
  cost: number;
}

export interface NavGrid {
  w: number;
  h: number;
  walk: Uint8Array;
  portals: Map<number, PortalEdge[]>;
}

export interface PathNode {
  i: number;
  j: number;
  layer: number;
  x: number;
  z: number;
  y: number;
}

export function nodeIndex(i: number, j: number, layer: number): number {
  return layer * LAYER_SIZE + j * NAV_W + i;
}

export function cellCenterX(i: number): number {
  return -MAP_CFG.halfX + i + 0.5;
}

export function cellCenterZ(j: number): number {
  return -MAP_CFG.halfZ + j + 0.5;
}

export function cellOf(x: number, z: number): { i: number; j: number } {
  const i = Math.max(0, Math.min(NAV_W - 1, Math.floor(x + MAP_CFG.halfX)));
  const j = Math.max(0, Math.min(NAV_H - 1, Math.floor(z + MAP_CFG.halfZ)));
  return { i, j };
}

export function layerY(layer: number): number {
  return layer === 1 ? MAP_CFG.catwalkY : 0;
}

export function buildNav(boxes: readonly (MapBox | AABB)[]): NavGrid {
  const walk = new Uint8Array(NAV_W * NAV_H * NAV_LAYERS);
  const r = MAP_CFG.navRadius;

  const blocksInBand = (b: AABB, cx: number, cz: number, bandLo: number, bandHi: number): boolean => {
    if (b.maxY <= bandLo || b.minY >= bandHi) return false;
    return cx >= b.minX - r && cx <= b.maxX + r && cz >= b.minZ - r && cz <= b.maxZ + r;
  };

  for (let j = 0; j < NAV_H; j++) {
    for (let i = 0; i < NAV_W; i++) {
      const cx = cellCenterX(i);
      const cz = cellCenterZ(j);
      // Layer 0 — ground
      let blocked = false;
      for (const ramp of RAMPS) {
        if (cx >= ramp.minX - r && cx <= ramp.maxX + r && cz >= ramp.minZ - r && cz <= ramp.maxZ + r) {
          // Block cells whose centre actually lies under the ramp slope (foot row stays open).
          if (cz > ramp.minZ && cz < ramp.maxZ) { blocked = true; break; }
        }
      }
      if (!blocked) {
        for (const b of boxes) {
          if (blocksInBand(b, cx, cz, 0.35, 1.75)) { blocked = true; break; }
        }
      }
      if (!blocked) walk[nodeIndex(i, j, 0)] = 1;

      // Layer 1 — catwalk
      if (cx >= CATWALK_RECT.minX && cx <= CATWALK_RECT.maxX && cz >= CATWALK_RECT.minZ && cz <= CATWALK_RECT.maxZ) {
        let blockedUp = false;
        for (const b of boxes) {
          if (blocksInBand(b, cx, cz, MAP_CFG.catwalkY + 0.35, MAP_CFG.catwalkY + 1.75)) { blockedUp = true; break; }
        }
        if (!blockedUp) walk[nodeIndex(i, j, 1)] = 1;
      }
    }
  }

  // Ramp portals: connect the foot cell (layer 0, just outside the ramp) to the top cell on the catwalk.
  const portals = new Map<number, PortalEdge[]>();
  const link = (a: number, b: number, cost: number) => {
    if (!walk[a] || !walk[b]) return;
    const la = portals.get(a);
    if (la) la.push({ to: b, cost }); else portals.set(a, [{ to: b, cost }]);
    const lb = portals.get(b);
    if (lb) lb.push({ to: a, cost }); else portals.set(b, [{ to: a, cost }]);
  };
  for (const ramp of RAMPS) {
    const headingSouth = ramp.yMaxZ < ramp.yMinZ; // ramp descends toward +z: foot at maxZ
    const footZ = headingSouth ? ramp.maxZ + 0.5 : ramp.minZ - 0.5;
    const topZ = headingSouth ? ramp.minZ - 0.5 : ramp.maxZ + 0.5;
    for (let i = 0; i < NAV_W; i++) {
      const cx = cellCenterX(i);
      if (cx < ramp.minX || cx > ramp.maxX) continue;
      const a = cellOf(cx, footZ);
      const b = cellOf(cx, topZ);
      const aIdx = nodeIndex(a.i, a.j, 0);
      const bIdx = nodeIndex(b.i, b.j, 1);
      link(aIdx, bIdx, 7.6);
    }
  }
  return { w: NAV_W, h: NAV_H, walk, portals };
}

export function isWalkable(nav: NavGrid, i: number, j: number, layer: number): boolean {
  if (i < 0 || j < 0 || i >= nav.w || j >= nav.h) return false;
  return nav.walk[nodeIndex(i, j, layer)] === 1;
}

/** Nearest walkable cell on a layer, searching outward in rings. */
export function nearestWalkable(
  nav: NavGrid, x: number, z: number, layer: number, maxRing = 8,
): { i: number; j: number } | null {
  const c = cellOf(x, z);
  if (isWalkable(nav, c.i, c.j, layer)) return c;
  let best: { i: number; j: number } | null = null;
  let bestD = Infinity;
  for (let ring = 1; ring <= maxRing; ring++) {
    for (let dj = -ring; dj <= ring; dj++) {
      for (let di = -ring; di <= ring; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== ring) continue;
        const i = c.i + di;
        const j = c.j + dj;
        if (!isWalkable(nav, i, j, layer)) continue;
        const dx = cellCenterX(i) - x;
        const dz = cellCenterZ(j) - z;
        const d = dx * dx + dz * dz;
        if (d < bestD) { bestD = d; best = { i, j }; }
      }
    }
    if (best) return best;
  }
  return null;
}

/** Binary min-heap keyed by f-score (parallel arrays, no allocations per op). */
export class MinHeap {
  private ids: number[] = [];
  private fs: number[] = [];
  get size(): number { return this.ids.length; }
  clear(): void { this.ids.length = 0; this.fs.length = 0; }
  push(id: number, f: number): void {
    const ids = this.ids;
    const fs = this.fs;
    let n = ids.length;
    ids.push(id);
    fs.push(f);
    while (n > 0) {
      const p = (n - 1) >> 1;
      if (fs[p] <= fs[n]) break;
      const ti = ids[p]; ids[p] = ids[n]; ids[n] = ti;
      const tf = fs[p]; fs[p] = fs[n]; fs[n] = tf;
      n = p;
    }
  }
  pop(): number {
    const ids = this.ids;
    const fs = this.fs;
    const top = ids[0];
    const lastId = ids.pop() as number;
    const lastF = fs.pop() as number;
    if (ids.length > 0) {
      ids[0] = lastId;
      fs[0] = lastF;
      let n = 0;
      const len = ids.length;
      for (;;) {
        const l = n * 2 + 1;
        const r = l + 1;
        let m = n;
        if (l < len && fs[l] < fs[m]) m = l;
        if (r < len && fs[r] < fs[m]) m = r;
        if (m === n) break;
        const ti = ids[m]; ids[m] = ids[n]; ids[n] = ti;
        const tf = fs[m]; fs[m] = fs[n]; fs[n] = tf;
        n = m;
      }
    }
    return top;
  }
}

export function heuristic(i: number, j: number, layer: number, gi: number, gj: number, gl: number): number {
  const dx = Math.abs(i - gi);
  const dz = Math.abs(j - gj);
  const octile = Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz);
  return octile + Math.abs(layer - gl) * 5;
}

const DIRS: readonly [number, number, number][] = [
  [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
  [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2],
];

/**
 * A* over the two-layer grid. Returns the cell path from the start cell (exclusive) to the goal cell.
 * The layer of a cell encodes the elevation, and portal edges join ground <-> catwalk through ramps.
 */
export function findPath(
  nav: NavGrid, sx: number, sz: number, sl: number, gx: number, gz: number, gl: number,
): PathNode[] | null {
  const s = nearestWalkable(nav, sx, sz, sl);
  const g = nearestWalkable(nav, gx, gz, gl);
  if (!s || !g) return null;
  const start = nodeIndex(s.i, s.j, sl);
  const goal = nodeIndex(g.i, g.j, gl);
  const total = nav.w * nav.h * NAV_LAYERS;
  const gScore = new Float32Array(total).fill(Infinity);
  const came = new Int32Array(total).fill(-1);
  const closed = new Uint8Array(total);
  const open = new MinHeap();
  gScore[start] = 0;
  open.push(start, heuristic(s.i, s.j, sl, g.i, g.j, gl));
  let found = start === goal;

  while (open.size > 0 && !found) {
    const cur = open.pop();
    if (closed[cur]) continue;
    closed[cur] = 1;
    if (cur === goal) { found = true; break; }
    const layer = Math.floor(cur / LAYER_SIZE);
    const rem = cur - layer * LAYER_SIZE;
    const j = Math.floor(rem / nav.w);
    const i = rem - j * nav.w;
    const curG = gScore[cur];

    for (const [di, dj, cost] of DIRS) {
      const ni = i + di;
      const nj = j + dj;
      if (!isWalkable(nav, ni, nj, layer)) continue;
      if (di !== 0 && dj !== 0) {
        // No corner cutting.
        if (!isWalkable(nav, i + di, j, layer) || !isWalkable(nav, i, j + dj, layer)) continue;
      }
      const nIdx = nodeIndex(ni, nj, layer);
      if (closed[nIdx]) continue;
      const ng = curG + cost;
      if (ng < gScore[nIdx]) {
        gScore[nIdx] = ng;
        came[nIdx] = cur;
        open.push(nIdx, ng + heuristic(ni, nj, layer, g.i, g.j, gl));
      }
    }
    const pEdges = nav.portals.get(cur);
    if (pEdges) {
      for (const e of pEdges) {
        if (closed[e.to]) continue;
        const ng = curG + e.cost;
        if (ng < gScore[e.to]) {
          gScore[e.to] = ng;
          came[e.to] = cur;
          const el = Math.floor(e.to / LAYER_SIZE);
          const er = e.to - el * LAYER_SIZE;
          const ej = Math.floor(er / nav.w);
          const ei = er - ej * nav.w;
          open.push(e.to, ng + heuristic(ei, ej, el, g.i, g.j, gl));
        }
      }
    }
  }
  if (!found) return null;

  const chain: number[] = [];
  let n = goal;
  let guard = 0;
  while (n !== -1 && guard++ < total) {
    chain.push(n);
    if (n === start) break;
    n = came[n];
  }
  chain.reverse();
  // Drop the start cell itself (the mover is already there).
  if (chain.length > 0 && chain[0] === start) chain.shift();
  const out: PathNode[] = [];
  for (const node of chain) {
    const layer = Math.floor(node / LAYER_SIZE);
    const rem = node - layer * LAYER_SIZE;
    const j = Math.floor(rem / nav.w);
    const i = rem - j * nav.w;
    out.push({ i, j, layer, x: cellCenterX(i), z: cellCenterZ(j), y: layerY(layer) });
  }
  return out;
}

/** Breadth-first reachability count used by tests and map sanity checks. */
export function floodCount(nav: NavGrid, si: number, sj: number, layer: number): number {
  if (!isWalkable(nav, si, sj, layer)) return 0;
  const seen = new Uint8Array(nav.w * nav.h * NAV_LAYERS);
  const stack: number[] = [nodeIndex(si, sj, layer)];
  seen[stack[0]] = 1;
  let count = 0;
  while (stack.length > 0) {
    const cur = stack.pop() as number;
    count++;
    const l = Math.floor(cur / LAYER_SIZE);
    const rem = cur - l * LAYER_SIZE;
    const j = Math.floor(rem / nav.w);
    const i = rem - j * nav.w;
    for (const [di, dj] of DIRS) {
      const ni = i + di;
      const nj = j + dj;
      if (!isWalkable(nav, ni, nj, l)) continue;
      if (di !== 0 && dj !== 0 && (!isWalkable(nav, i + di, j, l) || !isWalkable(nav, i, j + dj, l))) continue;
      const nIdx = nodeIndex(ni, nj, l);
      if (!seen[nIdx]) { seen[nIdx] = 1; stack.push(nIdx); }
    }
    const pe = nav.portals.get(cur);
    if (pe) {
      for (const e of pe) {
        if (!seen[e.to]) { seen[e.to] = 1; stack.push(e.to); }
      }
    }
  }
  return count;
}
