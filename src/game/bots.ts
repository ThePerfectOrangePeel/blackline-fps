// Bot AI: perception, tactical state machine, nav following, cover, bursts, squad roles.
// Bots steer their own yaw/pitch at a capped turn rate and fire along that aim — no snapping, no aimbot.

import { BOT_CFG, SIM_DT, type BotTuning, type Difficulty } from '../config';
import { DEG, Rng, angleDelta, clamp, damp, dist2 } from '../util';
import type { AABB } from '../sim/ballistics';
import { groundHeightAt } from '../sim/collision';
import { RAMPS, ROLE_WAYPOINTS, SPAWNS, type BotRole, type Waypoint } from '../sim/mapData';
import type { PathNode } from '../sim/nav';
import { actorEyeY, actorHeadY, type Actor } from './types';

export type BotState = 'patrol' | 'engage' | 'chase' | 'investigate' | 'cover';

export interface BotBrain {
  role: BotRole;
  slot: number;
  tuning: BotTuning;
  waypoints: Waypoint[];
  wpIndex: number;
  state: BotState;
  path: PathNode[] | null;
  pathIdx: number;
  goal: { x: number; z: number; layer: 0 | 1 } | null;
  needsPath: boolean;
  nextRepathAt: number;
  nextPerceiveAt: number;
  targetId: number | null;
  lastSeen: { x: number; z: number; t: number } | null;
  heard: { x: number; z: number; t: number } | null;
  reactionUntil: number;
  burstLeft: number;
  nextBurstAt: number;
  nextJitterAt: number;
  errYaw: number;
  errPitch: number;
  aimHead: boolean;
  strafeDir: number;
  strafeIn: number;
  nextStrafeAt: number;
  trackTime: number;
  blindUntil: number;
  coverGoal: { x: number; z: number; layer: 0 | 1 } | null;
  coverUntil: number;
  holdUntil: number;
  nextGrenadeAt: number;
  lastLayer: 0 | 1;
  stuckTimer: number;
  stuckCount: number;
  lastCheckX: number;
  lastCheckZ: number;
  wantX: number;
  wantZ: number;
  wantSpeed: number;
  wantSprint: boolean;
}

export interface BotContext {
  readonly now: number;
  readonly rng: Rng;
  readonly actors: readonly Actor[];
  readonly boxes: readonly AABB[];
  canSee(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean;
  queueRepath(actor: Actor, goal: { x: number; z: number; layer: 0 | 1 }): 'done' | 'wait';
  /** Attempts one shot along the bot's current aim. Returns true when a round was actually fired. */
  fire(actor: Actor, target: Actor | null): boolean;
  reload(actor: Actor): void;
  throwGrenade(actor: Actor, kind: 'frag' | 'flash', tx: number, tz: number): void;
  pickCover(actor: Actor, threatX: number, threatZ: number, maxDist: number, needLayer: 0 | 1): { x: number; z: number; layer: 0 | 1 } | null;
}

export function createBrain(actor: Actor, role: BotRole, difficulty: Difficulty, slot: number, rng: Rng): BotBrain {
  const tuning = BOT_CFG[difficulty];
  const base = ROLE_WAYPOINTS[role];
  const waypoints: Waypoint[] = base.map((w) => ({
    x: role === 'overwatch' ? w.x : w.x + rng.range(-0.8, 0.8),
    z: role === 'overwatch' ? w.z : w.z + rng.range(-0.8, 0.8),
    layer: w.layer,
  }));
  return {
    role, slot, tuning, waypoints,
    wpIndex: slot % waypoints.length,
    state: 'patrol',
    path: null, pathIdx: 0, goal: null,
    needsPath: true, nextRepathAt: 0,
    nextPerceiveAt: rng.range(0, 0.08),
    targetId: null, lastSeen: null, heard: null,
    reactionUntil: 0, burstLeft: 0, nextBurstAt: 0,
    nextJitterAt: 0, errYaw: 0, errPitch: 0, aimHead: false,
    strafeDir: rng.chance(0.5) ? 1 : -1, strafeIn: 0, nextStrafeAt: 0,
    trackTime: 0, blindUntil: 0,
    coverGoal: null, coverUntil: 0, holdUntil: 0, nextGrenadeAt: 0,
    lastLayer: actor.y > 2.4 ? 1 : 0,
    stuckTimer: 0, stuckCount: 0, lastCheckX: actor.x, lastCheckZ: actor.z,
    wantX: 0, wantZ: 0, wantSpeed: 0, wantSprint: false,
  };
}

function inRampZone(x: number, z: number): boolean {
  return x > 11.7 && x < 16.3 && ((z > 13.7 && z < 20.3) || (z > -20.3 && z < -13.7));
}

export function updateBot(actor: Actor, ctx: BotContext, dt: number): void {
  const b = actor.bot;
  if (!b) return;
  const t = b.tuning;
  const now = ctx.now;
  const rng = ctx.rng;
  b.wantX = 0; b.wantZ = 0; b.wantSpeed = 0; b.wantSprint = false;

  if (!actor.alive) {
    b.path = null; b.pathIdx = 0; b.goal = null; b.targetId = null; b.lastSeen = null; b.heard = null;
    b.needsPath = false; b.state = 'patrol'; b.blindUntil = 0; b.coverGoal = null; b.stuckCount = 0; b.stuckTimer = 0;
    return;
  }

  const eyeY = actorEyeY(actor);
  const curLayer: 0 | 1 = actor.y > 2.4 ? 1 : 0;
  if (b.lastLayer !== curLayer) {
    b.lastLayer = curLayer;
    // While traversing a ramp keep the active path; only reset when the ground under us really changed.
    if (!inRampZone(actor.x, actor.z)) {
      b.path = null; b.needsPath = true; b.nextRepathAt = 0;
    }
  }

  // ---------------- Perception (throttled per bot) ----------------
  // Bots only commit to enemies inside their engagement envelope, so lanes and the catwalk
  // get used instead of every bot duelling across the whole rig from spawn. The overwatch
  // role ignores long-range distractions until it has actually climbed to its post.
  const wpNow = b.waypoints[b.wpIndex];
  const toPost = b.role === 'overwatch' && wpNow.layer === 1 && curLayer === 0;
  const engageRange = toPost ? 9 : b.role === 'overwatch' ? 24 : 27;
  if (now >= b.nextPerceiveAt) {
    b.nextPerceiveAt = now + t.perceptionInterval * SIM_DT;
    let best: Actor | null = null;
    let bestScore = Infinity;
    for (const e of ctx.actors) {
      if (!e.alive || e.team === actor.team) continue;
      const dx = e.x - actor.x;
      const dz = e.z - actor.z;
      const d = Math.hypot(dx, dz);
      if (d > engageRange) continue;
      const toYaw = Math.atan2(-dx, -dz);
      const ang = Math.abs(angleDelta(actor.yaw, toYaw));
      const muzzleFlash = now - e.lastFiredAt < 0.8 && ang < 2.3 && d < 38;
      if (!(ang < 1.2 || d < 4.5 || muzzleFlash)) continue;
      if (!ctx.canSee(actor.x, eyeY + 0.12, actor.z, e.x, e.y + (e.crouchT > 0.5 ? 1.0 : 1.28), e.z)) continue;
      let score = d + ang * 5;
      if (e.id === b.targetId) score -= 9;
      if (score < bestScore) { bestScore = score; best = e; }
    }
    if (best) {
      if (best.id !== b.targetId) {
        b.targetId = best.id;
        b.reactionUntil = now + t.reaction * rng.range(0.85, 1.2);
        b.burstLeft = 0;
        b.nextBurstAt = now + rng.range(0.02, 0.1);
        b.trackTime = 0;
        b.nextJitterAt = 0;
        b.nextStrafeAt = now + rng.range(0.15, 0.5);
      }
      b.lastSeen = { x: best.x, z: best.z, t: now };
    } else if (b.targetId !== null) {
      const cur = ctx.actors.find((a) => a.id === b.targetId);
      if (!cur || !cur.alive || !b.lastSeen || now - b.lastSeen.t > 0.95) {
        b.targetId = null;
        b.trackTime = 0;
      }
    }
    // Shot by someone outside the envelope: remember where it came from and investigate.
    if (!best && now - actor.lastAttackerAt < 1.0) {
      const att = ctx.actors.find((a) => a.id === actor.lastAttackerId);
      if (att && att.alive) {
        b.heard = { x: att.x + rng.range(-1, 1), z: att.z + rng.range(-1, 1), t: now };
      }
    }
  }
  const target = b.targetId !== null ? ctx.actors.find((a) => a.id === b.targetId && a.alive) ?? null : null;
  const blind = b.blindUntil > now;

  // ---------------- State selection ----------------
  const prevState = b.state;
  const wantsRecover = actor.reloading || actor.hp < 52;
  if (blind) {
    b.state = 'cover';
  } else if (target) {
    b.state = (actor.reloading || actor.hp < t.retreatHp) ? 'cover' : 'engage';
  } else if (wantsRecover) {
    b.state = 'cover';
  } else if (b.lastSeen && now - b.lastSeen.t < 5.5) {
    b.state = 'chase';
  } else if (b.heard && now - b.heard.t < 4.5 && !toPost) {
    b.state = 'investigate';
  } else {
    b.state = 'patrol';
  }
  if (b.state !== prevState) {
    b.stuckCount = 0;
    b.stuckTimer = 0;
    b.path = null;
    b.pathIdx = 0;
    b.needsPath = true;
    b.nextRepathAt = 0;
    b.goal = null;
    if (b.state === 'cover') {
      const tx = target ? target.x : b.lastSeen?.x ?? actor.x + 2;
      const tz = target ? target.z : b.lastSeen?.z ?? actor.z + 2;
      b.coverGoal = ctx.pickCover(actor, tx, tz, target ? 8 : 6, curLayer);
      b.coverUntil = now + rng.range(2.2, 3.8);
    } else {
      b.coverGoal = null;
    }
  }

  // Reload when dry (and opportunistically in cover)
  if (!actor.reloading && actor.switchingTo === null) {
    if (actor.mag <= 0) ctx.reload(actor);
    else if (b.state === 'cover' && actor.mag <= 8 && actor.reserve > 0) ctx.reload(actor);
  }

  // ---------------- Aim + fire ----------------
  if (target && !blind) {
    const dx = target.x - actor.x;
    const dz = target.z - actor.z;
    const dist = Math.hypot(dx, dz) || 1;
    const aimY = target.y + (target.crouchT > 0.5 ? 0.95 : b.aimHead ? actorHeadY(target) : 1.12);
    const dy = aimY - (eyeY + 0.08);
    const trueYaw = Math.atan2(-dx, -dz);
    const truePitch = Math.atan2(dy, dist);
    if (now >= b.nextJitterAt) {
      b.nextJitterAt = now + rng.range(0.28, 0.62);
      const settle = clamp(b.trackTime / 2.2, 0, 1);
      const sigma = (t.aimSigmaDeg + (t.trackSigmaDeg - t.aimSigmaDeg) * settle) * DEG;
      b.errYaw = rng.gauss() * sigma;
      b.errPitch = rng.gauss() * sigma * 0.55;
    }
    b.trackTime += dt;
    const desiredYaw = trueYaw + b.errYaw + (target.sprinting ? 0.004 * rng.sign() : 0);
    const desiredPitch = clamp(truePitch + b.errPitch, -1.1, 1.1);
    const turn = t.turnRateDeg * DEG * dt;
    actor.yaw += clamp(angleDelta(actor.yaw, desiredYaw), -turn, turn);
    actor.pitch += clamp(desiredPitch - actor.pitch, -turn * 0.75, turn * 0.75);
    actor.adsHeld = true;

    const aimErr = Math.abs(angleDelta(actor.yaw, trueYaw));
    const tol = 0.07 + Math.atan2(0.45, Math.max(3, dist));
    const canShoot = now >= b.reactionUntil && !actor.reloading && actor.switchingTo === null
      && actor.mag > 0 && aimErr < tol && actor.grounded;
    if (canShoot) {
      if (b.burstLeft <= 0) {
        if (now >= b.nextBurstAt) {
          b.burstLeft = rng.int(t.burstMin, t.burstMax);
          b.aimHead = rng.chance(t.headBias);
        }
      } else if (ctx.fire(actor, target)) {
        b.burstLeft--;
        if (b.burstLeft <= 0) b.nextBurstAt = now + t.burstPause * rng.range(0.85, 1.4);
      }
    }
    // Occasional frag on a mid-range target
    if (actor.frags > 0 && now >= b.nextGrenadeAt && dist > 8 && dist < 16 && now > b.reactionUntil) {
      b.nextGrenadeAt = now + rng.range(9, 16);
      if (rng.chance(0.55)) ctx.throwGrenade(actor, 'frag', target.x, target.z);
    }
  } else {
    actor.adsHeld = false;
    actor.pitch = damp(actor.pitch, 0, 3.5, dt);
    b.burstLeft = 0;
    if (!target) b.trackTime = 0;
  }

  // ---------------- Movement ----------------
  if (b.state === 'engage' && target && !blind) {
    const dx = target.x - actor.x;
    const dz = target.z - actor.z;
    const dist = Math.hypot(dx, dz) || 1;
    const nx = dx / dist;
    const nz = dz / dist;
    let mx = 0;
    let mz = 0;
    if (dist > 17) {
      mx = nx; mz = nz;
    } else if (dist < 4.2) {
      mx = -nx; mz = -nz;
    } else {
      if (now >= b.nextStrafeAt) {
        b.nextStrafeAt = now + rng.range(0.5, 1.35);
        if (rng.chance(0.65)) b.strafeDir = -b.strafeDir;
        b.strafeIn = rng.range(-0.35, 0.6);
      }
      mx = -nz * b.strafeDir + nx * b.strafeIn;
      mz = nx * b.strafeDir + nz * b.strafeIn;
    }
    // Never strafe off the catwalk
    if (curLayer === 1 && (mx !== 0 || mz !== 0)) {
      const l = Math.hypot(mx, mz) || 1;
      const px = actor.x + (mx / l) * 1.0;
      const pz = actor.z + (mz / l) * 1.0;
      const gh = groundHeightAt(px, pz, actor.y, ctx.boxes, RAMPS);
      if (gh < actor.y - 0.7) {
        b.strafeDir = -b.strafeDir;
        mx = -nz * b.strafeDir + nx * 0.2;
        mz = nx * b.strafeDir + nz * 0.2;
        const l2 = Math.hypot(mx, mz) || 1;
        const gh2 = groundHeightAt(actor.x + (mx / l2) * 1.0, actor.z + (mz / l2) * 1.0, actor.y, ctx.boxes, RAMPS);
        if (gh2 < actor.y - 0.7) { mx = 0; mz = 0; }
      }
    }
    const l = Math.hypot(mx, mz);
    if (l > 0.01) {
      b.wantX = mx / l;
      b.wantZ = mz / l;
      b.wantSpeed = dist > 17 ? t.chaseSpeed : t.moveSpeed;
    }
    return;
  }

  // Goal-driven movement (patrol / chase / investigate / cover)
  let goal: { x: number; z: number; layer: 0 | 1 } | null = null;
  if (b.state === 'cover') {
    if (b.coverGoal && now < b.coverUntil) goal = b.coverGoal;
    else if (b.coverGoal && (target || actor.reloading || actor.hp < 70)) {
      // Arrived and holding: extend while still recovering or under fire
      b.coverUntil = now + 0.6;
      goal = b.coverGoal;
    } else if (!target && !actor.reloading && actor.hp >= 52) {
      b.coverGoal = null;
      b.state = b.lastSeen && now - b.lastSeen.t < 5.5 ? 'chase' : 'patrol';
      goal = null;
    }
  } else if (b.state === 'chase' && b.lastSeen) {
    goal = { x: b.lastSeen.x, z: b.lastSeen.z, layer: curLayer };
  } else if (b.state === 'investigate' && b.heard) {
    goal = { x: b.heard.x, z: b.heard.z, layer: curLayer };
  } else if (b.state === 'patrol') {
    const wp = b.waypoints[b.wpIndex];
    if (now >= b.holdUntil) goal = { x: wp.x, z: wp.z, layer: wp.layer };
  }

  const speed = b.state === 'chase' ? t.chaseSpeed : b.state === 'patrol' ? t.patrolSpeed : t.moveSpeed;
  let arrived = false;

  if (goal) {
    if (!b.goal || b.goal.x !== goal.x || b.goal.z !== goal.z || b.goal.layer !== goal.layer) {
      b.goal = { ...goal };
      b.path = null;
      b.pathIdx = 0;
      b.needsPath = true;
      b.nextRepathAt = 0;
    }
    if ((!b.path || b.needsPath) && now >= b.nextRepathAt && (!inRampZone(actor.x, actor.z) || !b.path)) {
      const res = ctx.queueRepath(actor, goal);
      if (res === 'wait') {
        b.needsPath = true;
      } else {
        b.needsPath = false;
        b.nextRepathAt = now + t.repathCooldown;
        b.pathIdx = 0;
      }
    }
    if (b.path && b.pathIdx < b.path.length) {
      const node = b.path[b.pathIdx];
      const dx = node.x - actor.x;
      const dz = node.z - actor.z;
      const d = Math.hypot(dx, dz);
      const layerOk = node.layer === curLayer || Math.abs(actor.y - node.y) < 0.9;
      if (d < 0.5 && layerOk) {
        b.pathIdx++;
        if (b.pathIdx >= b.path.length) { b.path = null; arrived = true; }
      } else {
        const l = d || 1;
        b.wantX = dx / l;
        b.wantZ = dz / l;
        b.wantSpeed = speed;
        const moveYaw = Math.atan2(-dx, -dz);
        const turn = t.turnRateDeg * DEG * 0.55 * dt;
        actor.yaw += clamp(angleDelta(actor.yaw, moveYaw), -turn, turn);
      }
    } else if (b.path) {
      b.path = null;
      arrived = true;
    } else if (!b.needsPath && now >= b.nextRepathAt) {
      // Path search failed outright — treat as arrived so patrol moves on.
      arrived = true;
    }
  }

  if (arrived) {
    if (b.state === 'patrol') {
      if (now >= b.holdUntil) {
        b.wpIndex = (b.wpIndex + 1) % b.waypoints.length;
        b.goal = null;
        b.holdUntil = now + (b.role === 'overwatch' ? rng.range(1.8, 4.2) : rng.range(0.25, 1.1));
      }
    } else if (b.state === 'chase') {
      if (b.lastSeen && dist2(actor.x, actor.z, b.lastSeen.x, b.lastSeen.z) < 2.2) b.lastSeen = null;
      b.goal = null;
    } else if (b.state === 'investigate') {
      b.heard = null;
      b.goal = null;
    }
  }

  // Stuck recovery
  b.stuckTimer += dt;
  if (b.stuckTimer >= 0.6) {
    const moved = dist2(actor.x, actor.z, b.lastCheckX, b.lastCheckZ);
    if ((b.wantX !== 0 || b.wantZ !== 0) && moved < 0.22) {
      b.stuckCount++;
      b.path = null;
      b.needsPath = true;
      b.nextRepathAt = 0;
      if (b.stuckCount >= 3) {
        b.stuckCount = 0;
        b.wpIndex = (b.wpIndex + 1) % b.waypoints.length;
        b.goal = null;
        b.coverGoal = null;
        b.lastSeen = null;
        b.heard = null;
      }
    } else {
      b.stuckCount = 0;
    }
    b.stuckTimer = 0;
    b.lastCheckX = actor.x;
    b.lastCheckZ = actor.z;
  }
}

/** Flash a bot: it loses its target lock and stops firing until `until`. */
export function flashBot(actor: Actor, until: number, strength: number): void {
  const b = actor.bot;
  if (!b) return;
  if (until > b.blindUntil) b.blindUntil = until;
  b.burstLeft = 0;
  if (strength > 0.45) {
    b.targetId = null;
    b.trackTime = 0;
  }
}

/** Squad spawn helper: role, weapon and call-sign slot come from the team's role table. */
export function spawnOffset(team: number, slot: number): Waypoint {
  const sp = SPAWNS[team][slot % SPAWNS[team].length];
  return { x: sp.x, z: sp.z, layer: 0 };
}
