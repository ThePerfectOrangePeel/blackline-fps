// Pure hitscan primitives: ray vs AABB / sphere / capsule, occlusion-aware shot resolution.

export interface AABB {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export interface RayHit {
  t: number;
  nx: number;
  ny: number;
  nz: number;
  index: number;
}

/** Ray vs axis-aligned box (slab test). Returns entry t and face normal, or null. */
export function rayAABB(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  b: AABB, maxT: number,
): RayHit | null {
  let tmin = 0;
  let tmax = maxT;
  let axis = -1;
  let sign = 0;

  if (Math.abs(dx) < 1e-9) {
    if (ox < b.minX || ox > b.maxX) return null;
  } else {
    const inv = 1 / dx;
    let t1 = (b.minX - ox) * inv;
    let t2 = (b.maxX - ox) * inv;
    let s = -1;
    if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = 0; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (Math.abs(dy) < 1e-9) {
    if (oy < b.minY || oy > b.maxY) return null;
  } else {
    const inv = 1 / dy;
    let t1 = (b.minY - oy) * inv;
    let t2 = (b.maxY - oy) * inv;
    let s = -1;
    if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = 1; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (Math.abs(dz) < 1e-9) {
    if (oz < b.minZ || oz > b.maxZ) return null;
  } else {
    const inv = 1 / dz;
    let t1 = (b.minZ - oz) * inv;
    let t2 = (b.maxZ - oz) * inv;
    let s = -1;
    if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
    if (t1 > tmin) { tmin = t1; axis = 2; sign = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (tmin > maxT) return null;
  return {
    t: tmin,
    nx: axis === 0 ? sign : 0,
    ny: axis === 1 ? sign : 0,
    nz: axis === 2 ? sign : 0,
    index: -1,
  };
}

/** Nearest hit against a list of boxes. */
export function raycastWorld(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  boxes: readonly AABB[], maxT: number,
): RayHit | null {
  let best: RayHit | null = null;
  let bestT = maxT;
  for (let i = 0; i < boxes.length; i++) {
    const h = rayAABB(ox, oy, oz, dx, dy, dz, boxes[i], bestT);
    if (h && h.t <= bestT) {
      if (best === null || h.t < bestT || best.index === -1) {
        best = { t: h.t, nx: h.nx, ny: h.ny, nz: h.nz, index: i };
        bestT = h.t;
      }
    }
  }
  return best;
}

export function raySphere(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  cx: number, cy: number, cz: number, r: number, maxT: number,
): number {
  const mx = ox - cx;
  const my = oy - cy;
  const mz = oz - cz;
  const b = mx * dx + my * dy + mz * dz;
  const c = mx * mx + my * my + mz * mz - r * r;
  if (c > 0 && b > 0) return -1;
  const disc = b * b - c;
  if (disc < 0) return -1;
  let t = -b - Math.sqrt(disc);
  if (t < 0) t = 0;
  return t <= maxT ? t : -1;
}

/** Ray vs capsule (segment p0 -> p1 with radius r). Returns entry t or -1. */
export function rayCapsule(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  p0x: number, p0y: number, p0z: number,
  p1x: number, p1y: number, p1z: number,
  r: number, maxT: number,
): number {
  let best = -1;
  // End spheres
  const s0 = raySphere(ox, oy, oz, dx, dy, dz, p0x, p0y, p0z, r, maxT);
  const s1 = raySphere(ox, oy, oz, dx, dy, dz, p1x, p1y, p1z, r, maxT);
  if (s0 >= 0) best = s0;
  if (s1 >= 0 && (best < 0 || s1 < best)) best = s1;

  // Cylinder body
  let ax = p1x - p0x;
  let ay = p1y - p0y;
  let az = p1z - p0z;
  const len = Math.sqrt(ax * ax + ay * ay + az * az);
  if (len > 1e-6) {
    ax /= len; ay /= len; az /= len;
    const dDotA = dx * ax + dy * ay + dz * az;
    const dpx = dx - ax * dDotA;
    const dpy = dy - ay * dDotA;
    const dpz = dz - az * dDotA;
    const mx = ox - p0x;
    const my = oy - p0y;
    const mz = oz - p0z;
    const mDotA = mx * ax + my * ay + mz * az;
    const mpx = mx - ax * mDotA;
    const mpy = my - ay * mDotA;
    const mpz = mz - az * mDotA;
    const A = dpx * dpx + dpy * dpy + dpz * dpz;
    const B = 2 * (mpx * dpx + mpy * dpy + mpz * dpz);
    const C = mpx * mpx + mpy * mpy + mpz * mpz - r * r;
    if (A > 1e-9) {
      const disc = B * B - 4 * A * C;
      if (disc >= 0) {
        const sq = Math.sqrt(disc);
        const t1 = (-B - sq) / (2 * A);
        const t2 = (-B + sq) / (2 * A);
        for (const t of [t1, t2]) {
          if (t < 0 || t > maxT) continue;
          const s = mDotA + t * dDotA;
          if (s >= 0 && s <= len) {
            if (best < 0 || t < best) best = t;
          }
        }
      }
    }
  }
  return best;
}

export interface ShotTarget {
  id: number;
  team: number;
  x: number;
  y: number;
  z: number;
  headY: number;
  bodyTop: number;
  bodyR: number;
  headR: number;
  alive: boolean;
}

export interface ShotResult {
  kind: 'none' | 'world' | 'actor';
  t: number;
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  targetId: number;
  head: boolean;
}

export const EMPTY_SHOT = (t: number, x: number, y: number, z: number): ShotResult => ({
  kind: 'none', t, x, y, z, nx: 0, ny: 1, nz: 0, targetId: -1, head: false,
});

/**
 * Resolve one hitscan shot against the world and every eligible target.
 * Head spheres are only credited when they are not occluded (post-occlusion check).
 */
export function resolveShot(
  ox: number, oy: number, oz: number,
  dx: number, dy: number, dz: number,
  maxT: number,
  boxes: readonly AABB[],
  targets: readonly ShotTarget[],
  shooterTeam: number,
  shooterId: number,
): ShotResult {
  const world = raycastWorld(ox, oy, oz, dx, dy, dz, boxes, maxT);
  let best: ShotResult = world
    ? {
        kind: 'world', t: world.t,
        x: ox + dx * world.t, y: oy + dy * world.t, z: oz + dz * world.t,
        nx: world.nx, ny: world.ny, nz: world.nz, targetId: -1, head: false,
      }
    : EMPTY_SHOT(maxT, ox + dx * maxT, oy + dy * maxT, oz + dz * maxT);
  let bestT = world ? world.t : maxT;

  for (const tg of targets) {
    if (!tg.alive || tg.id === shooterId || tg.team === shooterTeam) continue;
    const headT = raySphere(ox, oy, oz, dx, dy, dz, tg.x, tg.y + tg.headY, tg.z, tg.headR, bestT);
    const bodyT = rayCapsule(
      ox, oy, oz, dx, dy, dz,
      tg.x, tg.y + 0.32, tg.z,
      tg.x, tg.y + tg.bodyTop, tg.z,
      tg.bodyR, bestT,
    );
    let hitT = -1;
    let head = false;
    if (headT >= 0 && bodyT >= 0) {
      if (headT <= bodyT + 0.02) { hitT = headT; head = true; } else { hitT = bodyT; }
    } else if (headT >= 0) {
      hitT = headT; head = true;
    } else if (bodyT >= 0) {
      hitT = bodyT;
    }
    if (hitT < 0) continue;
    if (hitT < bestT) {
      bestT = hitT;
      best = {
        kind: 'actor', t: hitT,
        x: ox + dx * hitT, y: oy + dy * hitT, z: oz + dz * hitT,
        nx: -dx, ny: -dy, nz: -dz, targetId: tg.id, head,
      };
    }
  }
  return best;
}

/** True when nothing blocks the segment a -> b. */
export function segmentClear(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  boxes: readonly AABB[], padding = 0,
): boolean {
  let dx = bx - ax;
  let dy = by - ay;
  let dz = bz - az;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (len < 1e-6) return true;
  dx /= len; dy /= len; dz /= len;
  for (const b of boxes) {
    const expanded: AABB = padding === 0 ? b : {
      minX: b.minX - padding, maxX: b.maxX + padding,
      minY: b.minY - padding, maxY: b.maxY + padding,
      minZ: b.minZ - padding, maxZ: b.maxZ + padding,
    };
    const h = rayAABB(ax, ay, az, dx, dy, dz, expanded, len);
    if (h && h.t < len - 0.02) return false;
  }
  return true;
}
