// Shared runtime types (interfaces only, to keep bots.ts / match.ts / actors.ts acyclic).

import type { Team } from '../config';
import type { LoadoutEffects } from '../sim/loadout';
import type { StreakTracker } from '../sim/scoring';
import type { WeaponId } from '../sim/weapons';
import type { ActorView } from './actors';
import type { BotBrain } from './bots';

export interface Actor {
  id: number;
  team: Team;
  isPlayer: boolean;
  name: string;
  // transform (sim)
  x: number; y: number; z: number;
  prevX: number; prevY: number; prevZ: number;
  yaw: number; pitch: number;
  prevYaw: number; prevPitch: number;
  vx: number; vy: number; vz: number;
  grounded: boolean; crouch: boolean; sprinting: boolean;
  crouchT: number;
  // combat
  hp: number; alive: boolean; respawnAt: number; protectedUntil: number;
  lastDamageAt: number; lastShotAt: number; lastFiredAt: number; lastStepAt: number;
  // weapon
  weapon: WeaponId; mag: number; reserve: number;
  altWeapon: WeaponId | null; altMag: number; altReserve: number;
  reloading: boolean; reloadStart: number; reloadEnd: number;
  nextFireAt: number; shotIndex: number; lastShotClock: number;
  adsHeld: boolean; adsT: number; bloom: number;
  recoilPitch: number; recoilYaw: number; recoilLastAt: number;
  flinchPitch: number; flinchYaw: number; flinchHoldUntil: number;
  frags: number; flashes: number; nextGrenadeAt: number;
  switchingTo: WeaponId | null; switchEnd: number; switchT: number;
  // stats
  kills: number; deaths: number; assists: number;
  streak: StreakTracker;
  damageLog: Map<number, { amount: number; time: number }>;
  pingedUntil: number;
  // physics constants
  radius: number; height: number; stepHeight: number;
  // presentation
  view: ActorView | null;
  bot: BotBrain | null;
  landDip: number;
  fireKick: number;
  deadT: number;
  // modifiers
  reloadMult: number; hearingMult: number; regenDelay: number;
  // id of last attacker for HUD
  lastAttackerId: number;
  lastAttackerAt: number;
  stepDist: number;
  voicePitch: number;
}

export function actorHeadY(a: Actor): number {
  return a.crouchT > 0.5 ? 1.24 : 1.62;
}

export function actorEyeY(a: Actor): number {
  return a.y + 1.62 - a.crouchT * 0.5;
}

export function makeEffects(): LoadoutEffects {
  return { reloadMult: 1, hearingMult: 1, ammoMult: 1, regenDelay: 5, perkSet: new Set() };
}
