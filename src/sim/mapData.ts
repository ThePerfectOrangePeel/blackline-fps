// Rig 07 — static map data shared by rendering, collision, navigation and tests (pure).

import type { Team } from '../config';
import type { AABB } from './ballistics';

export type MatTag =
  | 'wall' | 'concrete' | 'container' | 'containerDark' | 'containerRust'
  | 'crate' | 'barrier' | 'pump' | 'console' | 'rack' | 'table'
  | 'leg' | 'deck' | 'roof' | 'lintel' | 'catbarrier' | 'tank';

export interface MapBox extends AABB {
  mat: MatTag;
}

export interface RampSurface {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  /** Deck height at z = minZ (north edge). */
  yMinZ: number;
  /** Deck height at z = maxZ (south edge). */
  yMaxZ: number;
}

export interface SpawnPoint {
  x: number;
  z: number;
  yaw: number;
}

export interface Waypoint {
  x: number;
  z: number;
  layer: 0 | 1;
}

export const MAP_CFG = {
  name: 'RIG 07',
  sizeX: 70,
  sizeZ: 46,
  halfX: 35,
  halfZ: 23,
  cell: 1,
  catwalkY: 3.2,
  navRadius: 0.3,
  spawnRoomZ: 15.5,
} as const;

export const CATWALK_RECT = { minX: 12, maxX: 16, minZ: -14, maxZ: 14, y: MAP_CFG.catwalkY } as const;
export const INTERIOR_RECT = { minX: -6, maxX: 6, minZ: -5, maxZ: 5, floorY: 0, roofY: 3.0 } as const;

export const RAMPS: readonly RampSurface[] = [
  { minX: 12, maxX: 16, minZ: 14, maxZ: 20, yMinZ: 3.2, yMaxZ: 0 }, // south ramp, climbs north
  { minX: 12, maxX: 16, minZ: -20, maxZ: -14, yMinZ: 0, yMaxZ: 3.2 }, // north ramp, climbs south
];

function box(
  minX: number, maxX: number, minZ: number, maxZ: number,
  minY: number, maxY: number, mat: MatTag,
): MapBox {
  return { minX, maxX, minY, maxY, minZ, maxZ, mat };
}

function buildBoxes(): MapBox[] {
  const b: MapBox[] = [];
  const add = (minX: number, maxX: number, minZ: number, maxZ: number, minY: number, maxY: number, mat: MatTag) => {
    b.push(box(minX, maxX, minZ, maxZ, minY, maxY, mat));
  };

  // ---- Perimeter bulwark (1.25m high, cannot be jumped: jump apex 0.885m) ----
  add(-35.6, -35, -23.6, 23.6, 0, 1.25, 'wall');
  add(35, 35.6, -23.6, 23.6, 0, 1.25, 'wall');
  add(-35.6, 35.6, -23.6, -23, 0, 1.25, 'wall');
  add(-35.6, 35.6, 23, 23.6, 0, 1.25, 'wall');

  // ---- Interior: Control Module (x -6..6, z -5..5), doors S, N (3.2m) and W (2m) ----
  add(-6, -1.6, 4.6, 5.0, 0, 3.2, 'concrete');
  add(1.6, 6, 4.6, 5.0, 0, 3.2, 'concrete');
  add(-1.6, 1.6, 4.6, 5.0, 2.4, 3.2, 'lintel');
  add(-6, -1.6, -5.0, -4.6, 0, 3.2, 'concrete');
  add(1.6, 6, -5.0, -4.6, 0, 3.2, 'concrete');
  add(-1.6, 1.6, -5.0, -4.6, 2.4, 3.2, 'lintel');
  add(-6.0, -5.6, -5.0, -1.0, 0, 3.2, 'concrete');
  add(-6.0, -5.6, 1.0, 5.0, 0, 3.2, 'concrete');
  add(-6.0, -5.6, -1.0, 1.0, 2.4, 3.2, 'lintel');
  add(5.6, 6.0, -5.0, 5.0, 0, 3.2, 'concrete');
  add(-6.2, 6.2, -5.2, 5.2, 3.0, 3.4, 'roof');
  // Interior props
  add(-0.9, 0.9, -0.6, 0.6, 0, 0.95, 'table');
  add(-5.3, -4.7, -4.4, -3.2, 0, 1.9, 'rack');
  add(-5.3, -4.7, 2.6, 4.2, 0, 1.1, 'console');
  add(4.7, 5.3, -4.2, -2.6, 0, 1.9, 'rack');
  add(4.7, 5.3, 1.6, 3.4, 0, 1.1, 'console');

  // ---- East catwalk (deck x 12..16, z -14..14) ----
  add(12, 16, -14, 14, 2.95, 3.2, 'deck');
  for (const zc of [-13.8, -4.67, 4.67, 13.8]) {
    add(12.05, 12.35, zc - 0.15, zc + 0.15, 0, 2.95, 'leg');
    add(15.65, 15.95, zc - 0.15, zc + 0.15, 0, 2.95, 'leg');
  }
  add(13.9, 15.1, -6.3, -5.7, 3.2, 4.1, 'catbarrier');
  add(13.9, 15.1, 5.7, 6.3, 3.2, 4.1, 'catbarrier');

  // ---- West lane: containers ----
  add(-30, -24, -13, -10.4, 0, 2.6, 'container');
  add(-30, -24, 1, 3.6, 0, 2.6, 'containerDark');
  add(-21.6, -19.0, -6, 0, 0, 2.6, 'containerRust');
  add(-15.4, -12.8, -14.6, -8.6, 0, 2.6, 'container');
  add(-32.2, -30.8, -6.0, -4.6, 0, 1.3, 'crate');
  add(-32.0, -30.8, 6.0, 7.2, 0, 1.0, 'crate');

  // ---- East lane: pump stations, tank, cover ----
  add(22, 28, -12, -8, 0, 2.2, 'pump');
  add(24, 29, 7, 11, 0, 2.0, 'pump');
  add(19.2, 19.8, -1.6, 1.6, 0, 1.15, 'barrier');
  add(29.6, 31.2, -3.0, -1.4, 0, 1.4, 'crate');
  add(30.0, 31.2, 2.6, 3.8, 0, 1.0, 'crate');
  add(30, 33, 14, 17, 0, 3.4, 'tank');
  add(29.5, 33, -17.5, -14.5, 0, 2.8, 'pump');

  // ---- Mid cover ----
  add(-5.2, -1.2, -11.9, -11.3, 0, 1.05, 'barrier');
  add(1.2, 5.2, 11.3, 11.9, 0, 1.05, 'barrier');
  add(-10.4, -7.6, -15.4, -14.8, 0, 1.05, 'barrier');
  add(7.6, 10.4, 14.8, 15.4, 0, 1.05, 'barrier');
  add(-10.4, -7.6, 14.8, 15.4, 0, 1.05, 'barrier');
  add(7.6, 10.4, -15.4, -14.8, 0, 1.05, 'barrier');
  add(8.7, 9.9, -7.4, -4.8, 0, 1.1, 'barrier');
  add(-17.5, -14.5, 8.6, 9.2, 0, 1.05, 'barrier');
  add(-17.5, -14.5, -9.2, -8.6, 0, 1.05, 'barrier');
  add(-13.0, -11.4, -5.4, -3.8, 0, 1.2, 'crate');
  add(8.9, 10.5, 4.9, 6.5, 0, 1.2, 'crate');
  add(-10.5, -8.9, 4.4, 6.0, 0, 1.2, 'crate');
  add(8.9, 10.5, -3.4, -1.8, 0, 1.2, 'crate');

  return b;
}

export const MAP_BOXES: readonly MapBox[] = buildBoxes();

export const SPAWNS: readonly SpawnPoint[][] = [
  // Team 0 — NIGHTJAR, south deck, facing north (yaw 0)
  [
    { x: 0, z: 19.5, yaw: 0 },
    { x: -3.5, z: 19.5, yaw: 0 },
    { x: 3.5, z: 19.5, yaw: 0 },
    { x: -6.5, z: 19.8, yaw: 0.2 },
    { x: 6.5, z: 19.8, yaw: -0.2 },
    { x: 0, z: 17.2, yaw: 0 },
  ],
  // Team 1 — EMBER, north deck, facing south (yaw PI)
  [
    { x: 0, z: -19.5, yaw: Math.PI },
    { x: -3.5, z: -19.5, yaw: Math.PI },
    { x: 3.5, z: -19.5, yaw: Math.PI },
    { x: -6.5, z: -19.8, yaw: Math.PI - 0.2 },
    { x: 6.5, z: -19.8, yaw: Math.PI + 0.2 },
    { x: 0, z: -17.2, yaw: Math.PI },
  ],
];

export type BotRole = 'assault' | 'flank' | 'east' | 'overwatch';

export const ROLE_WAYPOINTS: Record<BotRole, Waypoint[]> = {
  assault: [
    { x: -0.5, z: -8.5, layer: 0 },
    { x: -0.5, z: 8.5, layer: 0 },
    { x: 0.5, z: -12.5, layer: 0 },
    { x: 0.5, z: 12.5, layer: 0 },
  ],
  flank: [
    { x: -27, z: -8, layer: 0 },
    { x: -27, z: 6, layer: 0 },
    { x: -32.5, z: 0.5, layer: 0 },
    { x: -22.5, z: 8.5, layer: 0 },
  ],
  east: [
    { x: 18.5, z: -10, layer: 0 },
    { x: 18.5, z: 10, layer: 0 },
    { x: 25.5, z: 0.5, layer: 0 },
    { x: 18.5, z: 0.5, layer: 0 },
  ],
  overwatch: [
    { x: 14.5, z: -10.5, layer: 1 },
    { x: 13.5, z: 0.5, layer: 1 },
    { x: 14.5, z: 10.5, layer: 1 },
  ],
};

export const TEAM_ROLES: readonly [BotRole[], BotRole[]] = [
  ['assault', 'flank', 'overwatch'],
  ['assault', 'flank', 'east', 'overwatch'],
];

/** AABB list for ballistics / collision (no visual metadata). */
export const MAP_AABBS: readonly AABB[] = MAP_BOXES;

export function isInCatwalk(x: number, z: number): boolean {
  return x >= CATWALK_RECT.minX && x <= CATWALK_RECT.maxX && z >= CATWALK_RECT.minZ && z <= CATWALK_RECT.maxZ;
}

export function teamOfSpawn(index: number): Team {
  return index === 0 ? 0 : 1;
}
