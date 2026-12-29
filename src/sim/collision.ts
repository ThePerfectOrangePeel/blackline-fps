// Capsule-vs-AABB character collision + ramp surfaces (pure).

import type { AABB } from './ballistics';
import type { RampSurface } from './mapData';

/** Height of a ramp surface at (x, z), or null when outside the ramp footprint. */
export function rampHeightAt(r: RampSurface, x: number, z: number): number | null {
  if (x < r.minX || x > r.maxX || z < r.minZ || z > r.maxZ) return null;
  const t = (z - r.minZ) / (r.maxZ - r.minZ);
  return r.yMinZ + (r.yMaxZ - r.yMinZ) * t;
}

/**
 * Highest walkable surface at (x,z) that is reachable from feetY within stepHeight.
 * Floors default to y = 0.
 */
export function groundHeightAt(
  x: number, z: number, feetY: number,
  boxes: readonly AABB[], ramps: readonly RampSurface[],
  stepHeight = 0.55, support = 0.24,
): number {
  let g = 0;
  for (const r of ramps) {
    if (x < r.minX - support || x > r.maxX + support || z < r.minZ || z > r.maxZ) continue;
    const cx = Math.max(r.minX, Math.min(r.maxX, x));
    const y = rampHeightAt(r, cx, z);
    if (y !== null && y <= feetY + stepHeight + 0.02 && y > g) g = y;
  }
  for (const b of boxes) {
    const top = b.maxY;
    if (top > feetY + stepHeight + 0.02 || top <= g) continue;
    if (x > b.minX - support && x < b.maxX + support && z > b.minZ - support && z < b.maxZ + support) {
      g = top;
    }
  }
  return g;
}

export interface HorizontalMove {
  x: number;
  z: number;
  hitX: boolean;
  hitZ: boolean;
}

/** Axis-separated slide move for a vertical capsule approximated by its radius. */
export function moveHorizontal(
  x: number, y: number, z: number, dx: number, dz: number,
  radius: number, height: number, stepHeight: number,
  boxes: readonly AABB[], ramps: readonly RampSurface[],
): HorizontalMove {
  const res: HorizontalMove = { x, z, hitX: false, hitZ: false };
  const loY = y + stepHeight + 0.02;
  const hiY = y + height;

  const blocked = (px: number, pz: number): boolean => {
    for (const b of boxes) {
      if (b.maxY <= loY || b.minY >= hiY) continue;
      if (px > b.minX - radius && px < b.maxX + radius && pz > b.minZ - radius && pz < b.maxZ + radius) return true;
    }
    for (const r of ramps) {
      if (px < r.minX || px > r.maxX || pz < r.minZ || pz > r.maxZ) continue;
      const t = (pz - r.minZ) / (r.maxZ - r.minZ);
      const ry = r.yMinZ + (r.yMaxZ - r.yMinZ) * t;
      if (loY < ry) return true;
    }
    return false;
  };

  const sweep = (start: number, delta: number, check: (pos: number) => boolean): { pos: number; hit: boolean } => {
    if (delta === 0) return { pos: start, hit: false };
    const steps = Math.max(1, Math.ceil(Math.abs(delta) / 0.08));
    const inc = delta / steps;
    let pos = start;
    for (let s = 0; s < steps; s++) {
      if (check(pos + inc)) return { pos, hit: true };
      pos += inc;
    }
    return { pos, hit: false };
  };

  const xr = sweep(x, dx, (px) => blocked(px, z));
  res.x = xr.pos;
  res.hitX = xr.hit;
  const zr = sweep(z, dz, (pz) => blocked(res.x, pz));
  res.z = zr.pos;
  res.hitZ = zr.hit;
  return res;
}

/** Push a point out of any obstacle it spawned inside (spawn safety). */
export function resolvePenetration(
  x: number, z: number, radius: number,
  boxes: readonly AABB[],
): { x: number; z: number } {
  let px = x;
  let pz = z;
  for (let iter = 0; iter < 3; iter++) {
    for (const b of boxes) {
      const insideX = px > b.minX - radius && px < b.maxX + radius;
      const insideZ = pz > b.minZ - radius && pz < b.maxZ + radius;
      if (!insideX || !insideZ) continue;
      const pushLeft = px - (b.minX - radius);
      const pushRight = (b.maxX + radius) - px;
      const pushTop = pz - (b.minZ - radius);
      const pushBottom = (b.maxZ + radius) - pz;
      const m = Math.min(pushLeft, pushRight, pushTop, pushBottom);
      if (m === pushLeft) px = b.minX - radius;
      else if (m === pushRight) px = b.maxX + radius;
      else if (m === pushTop) pz = b.minZ - radius;
      else pz = b.maxZ + radius;
    }
  }
  return { x: px, z: pz };
}
