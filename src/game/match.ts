// Match runtime: 60Hz simulation of the player, bots, hitscan combat, projectiles, streaks and TDM rules.

import * as THREE from 'three';
import {
  CALLSIGNS_FRIENDLY, CALLSIGNS_HOSTILE, FLINCH_CFG, GRENADE_CFG, HEARING_CFG, MATCH_CFG, PLAYER_CFG,
  STREAK_CFG, type Difficulty, type StreakId, type Team,
} from '../config';
import { DEG, Rng, angleDelta, clamp, damp, dirFromAngles, dist2, lerp, wrapAngle, type V3 } from '../util';
import { MAP_AABBS, RAMPS, SPAWNS, TEAM_ROLES, type BotRole } from '../sim/mapData';
import { groundHeightAt, moveHorizontal, resolvePenetration } from '../sim/collision';
import { resolveShot, segmentClear, type ShotTarget } from '../sim/ballistics';
import { StreakTracker } from '../sim/scoring';
import { WEAPONS, damageAtRange, fireInterval, recoilFor, spreadFor, type WeaponId } from '../sim/weapons';
import { botWeapon, loadoutEffects, type Loadout } from '../sim/loadout';
import { TdmMatch } from '../sim/match';
import { findPath, cellCenterX, cellCenterZ, cellOf, isWalkable } from '../sim/nav';
import type { NavGrid } from '../sim/nav';
import { ActorView } from './actors';
import type { AudioEngine } from './audio';
import type { Effects } from './effects';
import type { Input } from './input';
import type { Settings } from './settings';
import type { World } from './world';
import type { ViewModel } from './viewmodel';
import { actorEyeY, actorHeadY, type Actor } from './types';
import { createBrain, flashBot, updateBot, type BotContext } from './bots';

export interface KillEvent {
  killer: Actor | null;
  victim: Actor;
  headshot: boolean;
  weapon: string;
  winner: Team | null;
}

export interface StreakEvent {
  actor: Actor;
  kind: 'earned' | 'activated' | 'ended' | 'sweep';
  ids?: StreakId[];
  id?: StreakId;
}

export interface MatchHooks {
  onStarted(): void;
  onEnded(winner: Team | null): void;
  onKill(ev: KillEvent): void;
  onAssist(actor: Actor): void;
  onLocalHit(ev: { target: Actor; head: boolean; killed: boolean; armor: boolean }): void;
  onPlayerDamaged(ev: { attacker: Actor | null; amount: number; dirX: number; dirZ: number; head: boolean }): void;
  onPlayerDied(killer: Actor | null): void;
  onPlayerRespawn(): void;
  onStreak(ev: StreakEvent): void;
  onFlashLocal(strength: number, duration: number): void;
}

export interface MatchDeps {
  world: World;
  effects: Effects;
  audio: AudioEngine;
  input: Input;
  viewmodel: ViewModel;
  settings: Settings;
  hooks: MatchHooks;
  difficulty: Difficulty;
  loadout: Loadout;
  seed: number;
  deploySec?: number;
  killsToWin?: number;
  durationSec?: number;
}

interface Projectile {
  active: boolean;
  kind: 'frag' | 'flash';
  ownerId: number;
  team: Team;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  fuseAt: number;
  bounceAt: number;
  mesh: THREE.Mesh;
}

interface DamageDir {
  dx: number;
  dz: number;
  t: number;
}

export class Match {
  readonly actors: Actor[] = [];
  readonly bots: Actor[] = [];
  readonly player: Actor;
  readonly match: TdmMatch;
  readonly rng: Rng;
  now = 0;
  endedEmitted = false;
  hitstopT = 0;
  trauma = 0;
  blindUntil = 0;
  blindStart = 0;
  blindStrength = 0;
  blindTotal = 0.001;
  damageDirs: DamageDir[] = [];
  // Presentation helpers
  lookRadX = 0;
  lookRadY = 0;
  private prevFireHeld = false;
  private repathBudget = 0;
  private projectiles: Projectile[] = [];
  private botCtx: BotContext;
  private tmpColor = new THREE.Color();
  private lastFov = 0;
  private playerLoadout: Loadout;
  private botCount: number;

  constructor(private deps: MatchDeps) {
    const { world, settings, input, viewmodel } = deps;
    this.rng = new Rng(deps.seed);
    this.playerLoadout = deps.loadout;
    this.match = new TdmMatch({
      deploySec: deps.deploySec ?? MATCH_CFG.deploySec,
      killsToWin: deps.killsToWin ?? MATCH_CFG.killsToWin,
      durationSec: deps.durationSec ?? MATCH_CFG.durationSec,
    });

    // ---- Player (id 0, team 0) ----
    const fx = loadoutEffects(deps.loadout);
    const p = this.makeActor(0, 0, true, 'NIGHTJAR-1', deps.loadout.primary, fx, deps.loadout);
    this.player = p;
    this.actors.push(p);

    // ---- Friendly bots (team 0): ROOK / HALO / MOTH ----
    const roles0 = TEAM_ROLES[0];
    for (let k = 0; k < roles0.length; k++) {
      const id = 1 + k;
      const sp = SPAWNS[0][k + 1];
      const w = botWeapon(0, k);
      const a = this.makeActor(id, 0, false, CALLSIGNS_FRIENDLY[k], w, null, null);
      this.placeAtSpawn(a, sp.x, sp.z, sp.yaw);
      a.bot = createBrain(a, roles0[k] as BotRole, deps.difficulty, k, this.rng);
      a.view = new ActorView(world.scene, 0, w, a.name, true);
      this.actors.push(a);
      this.bots.push(a);
    }
    // ---- Hostile bots (team 1): VULTURE / CINDER / BRICK / TALON ----
    const roles1 = TEAM_ROLES[1];
    for (let k = 0; k < roles1.length; k++) {
      const id = 4 + k;
      const sp = SPAWNS[1][k];
      const w = botWeapon(1, k);
      const a = this.makeActor(id, 1, false, CALLSIGNS_HOSTILE[k], w, null, null);
      this.placeAtSpawn(a, sp.x, sp.z, sp.yaw);
      a.bot = createBrain(a, roles1[k] as BotRole, deps.difficulty, k, this.rng);
      a.view = new ActorView(world.scene, 1, w, a.name, false);
      this.actors.push(a);
      this.bots.push(a);
    }
    this.botCount = this.bots.length;

    // Place the player at the primary south spawn
    const ps = SPAWNS[0][0];
    this.placeAtSpawn(p, ps.x, ps.z, ps.yaw);
    p.altWeapon = deps.loadout.pistol ? 'pistol' : null;
    p.altMag = deps.loadout.pistol ? WEAPONS.pistol.mag : 0;
    p.altReserve = deps.loadout.pistol ? Math.round(WEAPONS.pistol.reserve * fx.ammoMult) : 0;

    // Register combatants with the rules engine
    for (const a of this.actors) {
      this.match.addCombatant({ id: a.id, name: a.name, team: a.team, isPlayer: a.isPlayer });
    }

    // Grenade pool
    const nadeGeo = new THREE.IcosahedronGeometry(0.075, 1);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({ color: 0x1c2126, roughness: 0.5, metalness: 0.6 });
      const mesh = new THREE.Mesh(nadeGeo, mat);
      mesh.visible = false;
      mesh.castShadow = false;
      world.scene.add(mesh);
      this.projectiles.push({ active: false, kind: 'frag', ownerId: -1, team: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, fuseAt: 0, bounceAt: 0, mesh });
    }

    const self = this;
    this.botCtx = {
      get now() { return self.now; },
      get rng() { return self.rng; },
      get actors() { return self.actors; },
      boxes: MAP_AABBS,
      canSee: (ax, ay, az, bx, by, bz) => segmentClear(ax, ay, az, bx, by, bz, MAP_AABBS),
      queueRepath: (actor, goal) => self.queueRepath(actor, goal),
      fire: (actor) => self.tryFire(actor),
      reload: (actor) => self.startReload(actor),
      throwGrenade: (actor, kind, tx, tz) => self.throwGrenade(actor, kind, tx, tz),
      pickCover: (actor, tx, tz, maxDist, layer) => self.pickCover(actor, tx, tz, maxDist, layer),
    };
    void viewmodel; void input; void settings;
  }

  // ---------------------------------------------------------------- construction helpers

  private makeActor(
    id: number, team: Team, isPlayer: boolean, name: string, weapon: WeaponId,
    fx: ReturnType<typeof loadoutEffects> | null, loadout: Loadout | null,
  ): Actor {
    const def = WEAPONS[weapon];
    const reserve = Math.round(def.reserve * (fx?.ammoMult ?? 1));
    const a: Actor = {
      id, team, isPlayer, name,
      x: 0, y: 0, z: 0, prevX: 0, prevY: 0, prevZ: 0,
      yaw: 0, pitch: 0, prevYaw: 0, prevPitch: 0,
      vx: 0, vy: 0, vz: 0, grounded: true, crouch: false, sprinting: false, crouchT: 0,
      hp: PLAYER_CFG.maxHp, alive: true, respawnAt: 0, protectedUntil: 0,
      lastDamageAt: -100, lastShotAt: -100, lastFiredAt: -100, lastStepAt: 0,
      weapon, mag: def.mag, reserve,
      altWeapon: null, altMag: 0, altReserve: 0,
      reloading: false, reloadStart: 0, reloadEnd: 0,
      nextFireAt: 0, shotIndex: 0, lastShotClock: -100,
      adsHeld: false, adsT: 0, bloom: 0,
      recoilPitch: 0, recoilYaw: 0, recoilLastAt: -100,
      flinchPitch: 0, flinchYaw: 0, flinchHoldUntil: 0,
      frags: loadout ? (loadout.frag ? 1 : 0) : 1, flashes: loadout ? (loadout.flash ? 1 : 0) : 0,
      nextGrenadeAt: 0,
      switchingTo: null, switchEnd: 0, switchT: 0,
      kills: 0, deaths: 0, assists: 0,
      streak: new StreakTracker(),
      damageLog: new Map(),
      pingedUntil: 0,
      radius: isPlayer ? PLAYER_CFG.radius : 0.34,
      height: PLAYER_CFG.height,
      stepHeight: PLAYER_CFG.stepHeight,
      view: null, bot: null,
      landDip: 0, fireKick: 0, deadT: 0,
      reloadMult: fx?.reloadMult ?? 1, hearingMult: fx?.hearingMult ?? 1, regenDelay: fx?.regenDelay ?? PLAYER_CFG.regenDelay,
      lastAttackerId: -1, lastAttackerAt: -100,
      stepDist: 0, voicePitch: 0.9 + (id % 5) * 0.05,
    };
    return a;
  }

  private placeAtSpawn(a: Actor, x: number, z: number, yaw: number): void {
    a.x = x; a.z = z; a.y = 0;
    a.prevX = x; a.prevY = 0; a.prevZ = z;
    a.yaw = yaw; a.pitch = 0; a.prevYaw = yaw; a.prevPitch = 0;
    a.vx = 0; a.vy = 0; a.vz = 0;
    a.grounded = true; a.crouch = false; a.crouchT = 0; a.sprinting = false;
    a.hp = PLAYER_CFG.maxHp; a.alive = true; a.deadT = 0;
    a.damageLog.clear();
    a.reloading = false; a.switchingTo = null; a.switchT = 0;
    a.recoilPitch = 0; a.recoilYaw = 0; a.flinchPitch = 0; a.flinchYaw = 0;
    a.bloom = 0; a.adsT = 0; a.adsHeld = false; a.shotIndex = 0; a.landDip = 0; a.fireKick = 0;
    a.nextFireAt = this.now + 0.25;
    a.lastDamageAt = this.now - 100;
  }

  // ---------------------------------------------------------------- public controls

  activateStreak(a: Actor): StreakId | null {
    const id = a.streak.activate(this.now);
    if (!id) return null;
    this.deps.hooks.onStreak({ actor: a, kind: 'activated', id });
    return id;
  }

  queueRepath(actor: Actor, goal: { x: number; z: number; layer: 0 | 1 }): 'done' | 'wait' {
    if (this.repathBudget <= 0) return 'wait';
    this.repathBudget--;
    const layer = actor.y > 2.4 ? 1 : 0;
    const path = findPath(this.deps.world.nav, actor.x, actor.z, layer, goal.x, goal.z, goal.layer);
    const b = actor.bot;
    if (b) {
      b.path = path;
      b.pathIdx = 0;
    }
    return 'done';
  }

  pickCover(actor: Actor, threatX: number, threatZ: number, maxDist: number, layer: 0 | 1): { x: number; z: number; layer: 0 | 1 } | null {
    const nav: NavGrid = this.deps.world.nav;
    const c = cellOf(actor.x, actor.z);
    const R = Math.ceil(maxDist);
    const groundY = layer === 1 ? 3.2 : 0;
    let best: { x: number; z: number; layer: 0 | 1 } | null = null;
    let bestScore = Infinity;
    for (let dj = -R; dj <= R; dj++) {
      for (let di = -R; di <= R; di++) {
        if (di * di + dj * dj > R * R) continue;
        const i = c.i + di;
        const j = c.j + dj;
        if (!isWalkable(nav, i, j, layer)) continue;
        const x = cellCenterX(i);
        const z = cellCenterZ(j);
        const d = dist2(x, z, actor.x, actor.z);
        if (d > maxDist) continue;
        const visible = segmentClear(threatX, groundY + 1.55, threatZ, x, groundY + 1.05, z, MAP_AABBS);
        const score = d + (visible ? 16 : 0) - (di === 0 && dj === 0 ? 4 : 0);
        if (score < bestScore) { bestScore = score; best = { x, z, layer }; }
      }
    }
    return best;
  }

  // ---------------------------------------------------------------- simulation step

  private endedNow(): boolean {
    return this.match.phase === 'ended';
  }

  step(dt: number): void {
    if (this.endedNow()) {
      if (!this.endedEmitted) { this.endedEmitted = true; this.deps.hooks.onEnded(this.match.winner); }
      return;
    }
    this.now += dt;
    this.repathBudget = 1;
    const tick = this.match.tick(dt);
    if (tick.started) {
      for (const a of this.actors) a.protectedUntil = this.now + MATCH_CFG.spawnProtectionSec;
      this.deps.hooks.onStarted();
    }
    if (this.match.phase === 'deploy') {
      this.lookOnlyPlayer();
      return;
    }
    if (this.endedNow()) {
      if (!this.endedEmitted) { this.endedEmitted = true; this.deps.hooks.onEnded(this.match.winner); }
      return;
    }

    for (const a of this.actors) {
      a.prevX = a.x; a.prevY = a.y; a.prevZ = a.z;
      a.prevYaw = a.yaw; a.prevPitch = a.pitch;
    }

    this.stepPlayer(dt);
    for (const b of this.bots) this.stepBot(b, dt);
    this.updateProjectiles(dt);
    this.updateRespawns();

    this.trauma = Math.max(0, this.trauma - 1.7 * dt);
    if (this.damageDirs.length > 0 && this.now - this.damageDirs[0].t > 1.7) {
      this.damageDirs = this.damageDirs.filter((d) => this.now - d.t <= 1.7);
    }
    if (this.endedNow() && !this.endedEmitted) {
      this.endedEmitted = true;
      this.deps.hooks.onEnded(this.match.winner);
    }
  }

  private lookOnlyPlayer(): void {
    const p = this.player;
    const def = WEAPONS[p.weapon];
    const look = this.deps.input.consumeLook();
    const sens = 0.0022 * this.deps.settings.sensitivity * (this.deps.settings.fov / 85);
    p.yaw = wrapAngle(p.yaw - look.dx * sens);
    p.pitch = clamp(p.pitch - look.dy * sens * (this.deps.settings.invertY ? -1 : 1), -1.45, 1.45);
    this.lookRadX = 0; this.lookRadY = 0;
    this.deps.input.consumePressed();
    this.prevFireHeld = this.deps.input.fireHeld;
  }

  private stepPlayer(dt: number): void {
    const p = this.player;
    const input = this.deps.input;
    const settings = this.deps.settings;
    const def = WEAPONS[p.weapon];
    const look = input.consumeLook();
    const sens = 0.0022 * settings.sensitivity * lerp(1, def.zoom, p.adsT) * (settings.fov / 85);
    const inv = settings.invertY ? -1 : 1;
    p.yaw = wrapAngle(p.yaw - look.dx * sens);
    p.pitch = clamp(p.pitch - look.dy * sens * inv, -1.45, 1.45);
    this.lookRadX = -look.dx * sens;
    this.lookRadY = -look.dy * sens * inv;

    const pressed = input.consumePressed();
    if (!p.alive) {
      this.updateTimers(p, dt);
      this.prevFireHeld = input.fireHeld;
      p.adsHeld = false;
      return;
    }
    let wantJump = false;
    if (pressed.has('jump')) wantJump = true;
    if (pressed.has('crouch')) p.crouch = !p.crouch;
    if (pressed.has('reload')) this.startReload(p);
    if (pressed.has('swap')) this.startSwitch(p);
    if (pressed.has('frag')) this.throwGrenade(p, 'frag');
    if (pressed.has('flash')) this.throwGrenade(p, 'flash');
    if (pressed.has('streak')) this.activateStreak(p);

    // Movement intent (keyboard + touch stick), local -> world
    const kb = input.keybinds;
    let mf = 0;
    let mr = 0;
    if (input.keys.has(kb.forward)) mf += 1;
    if (input.keys.has(kb.back)) mf -= 1;
    if (input.keys.has(kb.left)) mr -= 1;
    if (input.keys.has(kb.right)) mr += 1;
    const touch = input.touch;
    if (touch.active) { mf += touch.moveZ; mr += touch.moveX; }
    const mag = Math.hypot(mf, mr);
    if (mag > 1) { mf /= mag; mr /= mag; }
    const fwdX = -Math.sin(p.yaw);
    const fwdZ = -Math.cos(p.yaw);
    const rightX = Math.cos(p.yaw);
    const rightZ = -Math.sin(p.yaw);
    const wishX = fwdX * mf + rightX * mr;
    const wishZ = fwdZ * mf + rightZ * mr;

    p.adsHeld = input.adsHeld;
    const wantSprintKey = input.keys.has(kb.sprint);
    const stickMag = Math.hypot(touch.moveX, touch.moveZ);
    const wantSprint = mf > 0.5 && mag > 0.1 && (wantSprintKey || (input.touchMode && touch.active && stickMag > 0.92))
      && !p.crouch && p.adsT < 0.25 && !p.reloading && p.switchingTo === null;
    const speedBase = p.crouch ? PLAYER_CFG.crouchSpeed : wantSprint ? PLAYER_CFG.sprintSpeed : PLAYER_CFG.walkSpeed;
    const speed = speedBase * lerp(1, def.adsMove, p.adsT);

    this.updateTimers(p, dt);
    this.moveActor(p, mag > 0.02 ? wishX : 0, mag > 0.02 ? wishZ : 0, speed, wantSprint, wantJump, dt);

    // Firing
    const fireHeld = input.fireHeld;
    const wantFire = def.auto ? fireHeld : (fireHeld && !this.prevFireHeld) || (settings.autoFire && fireHeld);
    this.prevFireHeld = fireHeld;
    if (wantFire) this.tryFire(p);
    void this.botCount;
  }

  private stepBot(a: Actor, dt: number): void {
    const b = a.bot;
    if (!b) return;
    if (a.alive) {
      updateBot(a, this.botCtx, dt);
    }
    this.updateTimers(a, dt);
    if (!a.alive) return;
    if (b.wantSpeed > 0 && (b.wantX !== 0 || b.wantZ !== 0)) {
      this.moveActor(a, b.wantX, b.wantZ, b.wantSpeed, false, false, dt);
    } else {
      this.moveActor(a, 0, 0, 0, false, false, dt);
    }
  }

  private updateTimers(a: Actor, dt: number): void {
    const now = this.now;
    const def = WEAPONS[a.weapon];
    if (!a.alive) {
      a.deadT += dt;
      a.reloading = false;
      a.adsHeld = false;
      return;
    }
    // health regen
    if (a.hp < PLAYER_CFG.maxHp && now - a.lastDamageAt >= a.regenDelay) {
      a.hp = Math.min(PLAYER_CFG.maxHp, a.hp + PLAYER_CFG.regenRate * dt);
    }
    // crouch blend
    const ct = a.crouch ? 1 : 0;
    const stepC = dt * 8;
    a.crouchT = a.crouchT < ct ? Math.min(ct, a.crouchT + stepC) : Math.max(ct, a.crouchT - stepC);
    // flinch
    if (now >= a.flinchHoldUntil) {
      a.flinchPitch = damp(a.flinchPitch, 0, FLINCH_CFG.decay, dt);
      a.flinchYaw = damp(a.flinchYaw, 0, FLINCH_CFG.decay, dt);
    }
    // recoil recovery
    if (now - a.recoilLastAt > 0.1) {
      a.recoilPitch = damp(a.recoilPitch, 0, def.recoilRecover, dt);
      a.recoilYaw = damp(a.recoilYaw, 0, def.recoilRecover, dt);
    }
    a.bloom = Math.max(0, a.bloom - def.bloomRecover * dt);
    // ADS blend
    const wantAds = a.adsHeld && !a.reloading && !a.sprinting && a.switchingTo === null && a.grounded;
    const adsRate = dt / Math.max(0.05, def.adsTime);
    a.adsT = wantAds ? Math.min(1, a.adsT + adsRate) : Math.max(0, a.adsT - adsRate * 1.35);
    // reload finish
    if (a.reloading && now >= a.reloadEnd) {
      const need = def.mag - a.mag;
      const take = Math.min(need, a.reserve);
      a.mag += take;
      a.reserve -= take;
      a.reloading = false;
    }
    // weapon swap
    if (a.switchingTo !== null && now >= a.switchEnd) this.completeSwitch(a);
    a.switchT = a.switchingTo !== null ? Math.max(0, (a.switchEnd - now) / 0.32) : 0;
    // recoil pattern reset when not firing
    if (a.shotIndex > 0 && now - a.lastShotClock > 0.35) a.shotIndex = 0;
    a.fireKick = damp(a.fireKick, 0, 14, dt);
    a.landDip = damp(a.landDip, 0, 9, dt);
    // streak timers
    const ev = a.streak.tick(now);
    if (a.isPlayer) {
      if (ev.sweep) {
        this.deps.hooks.onStreak({ actor: a, kind: 'sweep', id: a.streak.active?.id });
        this.deps.audio.play('uav_beep');
      }
      if (ev.ended) {
        this.deps.hooks.onStreak({ actor: a, kind: 'ended', id: ev.ended });
        this.deps.audio.play('streak_end');
      }
    }
  }

  // ---------------------------------------------------------------- movement physics

  private moveActor(a: Actor, wx: number, wz: number, speed: number, wantSprint: boolean, wantJump: boolean, dt: number): void {
    const moving = speed > 0.01 && (wx !== 0 || wz !== 0);
    const canSprint = wantSprint && a.grounded && !a.crouch && moving && a.alive;
    a.sprinting = canSprint;
    const tvx = moving ? wx * speed : 0;
    const tvz = moving ? wz * speed : 0;
    const k = a.grounded ? PLAYER_CFG.groundAccel : PLAYER_CFG.airAccel;
    a.vx = damp(a.vx, tvx, k, dt);
    a.vz = damp(a.vz, tvz, k, dt);
    if (!moving && Math.abs(a.vx) < 0.02) a.vx = 0;
    if (!moving && Math.abs(a.vz) < 0.02) a.vz = 0;

    const mv = moveHorizontal(a.x, a.y, a.z, a.vx * dt, a.vz * dt, a.radius, a.height, a.stepHeight, MAP_AABBS, RAMPS);
    if (mv.hitX) a.vx = 0;
    if (mv.hitZ) a.vz = 0;
    a.x = mv.x;
    a.z = mv.z;

    const g = groundHeightAt(a.x, a.z, a.y, MAP_AABBS, RAMPS, a.stepHeight, 0.24);
    if (a.grounded) {
      if (g >= a.y - 0.45) {
        a.y = g;
        a.vy = 0;
      } else {
        a.grounded = false;
        a.vy = 0;
      }
      if (wantJump && a.alive) {
        a.vy = PLAYER_CFG.jumpVel;
        a.grounded = false;
        a.y += 0.03;
        if (a.isPlayer) this.deps.audio.play('jump', { gain: 0.5 });
      }
    }
    if (!a.grounded) {
      a.vy -= PLAYER_CFG.gravity * dt;
      const ny = a.y + a.vy * dt;
      if (ny <= g) {
        const impact = -a.vy;
        a.y = g;
        a.vy = 0;
        a.grounded = true;
        if (impact > PLAYER_CFG.landShakeVel) {
          const f = clamp(impact / 15, 0, 1);
          if (a.isPlayer) {
            this.deps.audio.play('land', { gain: 0.55 });
            a.landDip = Math.max(a.landDip, f);
            this.addTrauma(f * 0.2);
          }
        }
      } else {
        a.y = ny;
      }
    }

    // Footsteps + noise
    if (a.grounded && a.alive) {
      const sp = Math.hypot(a.vx, a.vz);
      if (sp > 1.2) {
        a.stepDist += sp * dt;
        const stride = a.sprinting ? 2.5 : a.crouch ? 1.9 : 2.0;
        if (a.stepDist >= stride) {
          a.stepDist = 0;
          a.lastStepAt = this.now;
          if (a.isPlayer) {
            this.deps.audio.play('step', { gain: a.sprinting ? 0.5 : a.crouch ? 0.2 : 0.34, rate: 0.9 + this.rng.next() * 0.2 });
            const radius = (a.sprinting ? HEARING_CFG.sprint : a.crouch ? 2.4 : HEARING_CFG.walk) * a.hearingMult;
            this.emitNoise(a.x, a.z, radius, a.id);
          } else {
            this.deps.audio.play('step', { pos: { x: a.x, y: a.y + 0.1, z: a.z }, gain: 0.85, rate: 0.85 + this.rng.next() * 0.25 });
          }
        }
      }
    }
  }

  private emitNoise(x: number, z: number, radius: number, sourceId: number): void {
    if (radius <= 0) return;
    const src = this.actors.find((a) => a.id === sourceId);
    if (!src) return;
    for (const a of this.actors) {
      if (!a.alive || !a.bot || a.team === src.team) continue;
      if (a.bot.targetId !== null) continue;
      const d = dist2(a.x, a.z, x, z);
      if (d > radius * a.bot.tuning.hearingMul) continue;
      a.bot.heard = { x: x + this.rng.range(-1.5, 1.5), z: z + this.rng.range(-1.5, 1.5), t: this.now };
    }
  }

  // ---------------------------------------------------------------- weapons

  startReload(a: Actor): void {
    const def = WEAPONS[a.weapon];
    if (!a.alive || a.reloading || a.switchingTo !== null) return;
    if (a.mag >= def.mag || a.reserve <= 0) return;
    a.reloading = true;
    a.reloadStart = this.now;
    a.reloadEnd = this.now + def.reloadTime * a.reloadMult;
    if (a.isPlayer) this.deps.audio.play('reload', { gain: 0.75 });
    else this.deps.audio.play('reload', { pos: { x: a.x, y: a.y + 1.2, z: a.z }, gain: 0.65, rate: 1.25 });
  }

  startSwitch(a: Actor): void {
    if (a.switchingTo !== null || !a.altWeapon || !a.alive) return;
    a.switchingTo = a.altWeapon;
    a.switchEnd = this.now + 0.32;
    a.reloading = false;
    a.adsHeld = false;
    if (a.isPlayer) this.deps.audio.play('swap');
  }

  private completeSwitch(a: Actor): void {
    const next = a.switchingTo;
    if (!next) { a.switchingTo = null; return; }
    const prev = a.weapon;
    const prevMag = a.mag;
    const prevReserve = a.reserve;
    a.weapon = next;
    a.altWeapon = prev;
    a.mag = a.altMag;
    a.reserve = a.altReserve;
    a.altMag = prevMag;
    a.altReserve = prevReserve;
    a.shotIndex = 0;
    a.bloom = 0;
    a.recoilPitch = 0; a.recoilYaw = 0;
    a.switchingTo = null;
    a.switchT = 0;
    a.nextFireAt = this.now + 0.06;
  }

  /** Fires one round if the actor's weapon is ready. Returns true when a shot left the barrel. */
  tryFire(a: Actor): boolean {
    const def = WEAPONS[a.weapon];
    const now = this.now;
    if (!a.alive || a.switchingTo !== null || a.reloading) return false;
    if (now < a.nextFireAt) return false;
    if (a.mag <= 0) {
      a.nextFireAt = now + 0.22;
      this.deps.audio.play('dry', a.isPlayer ? { gain: 0.6 } : { pos: { x: a.x, y: a.y + 1.3, z: a.z }, gain: 0.5 });
      if (a.reserve > 0) this.startReload(a);
      return false;
    }
    if (a.sprinting) {
      a.sprinting = false;
      a.nextFireAt = now + PLAYER_CFG.sprintOutDelay;
      return false;
    }
    this.performShot(a);
    return true;
  }

  private toShotTargets(): ShotTarget[] {
    const out: ShotTarget[] = [];
    for (const a of this.actors) {
      if (!a.alive) continue;
      out.push({
        id: a.id, team: a.team, x: a.x, y: a.y, z: a.z,
        headY: actorHeadY(a),
        bodyTop: 1.25 - a.crouchT * 0.42,
        bodyR: 0.3,
        headR: 0.155,
        alive: a.alive,
      });
    }
    return out;
  }

  private muzzlePos(a: Actor): V3 {
    const eye = actorEyeY(a);
    const yaw = a.yaw + a.recoilYaw + a.flinchYaw;
    const pitch = a.pitch + a.recoilPitch + a.flinchPitch;
    const f = dirFromAngles(yaw, pitch);
    const rx = Math.cos(yaw);
    const rz = -Math.sin(yaw);
    if (a.isPlayer) {
      const m = this.deps.viewmodel.getMuzzleWorld();
      // Fallback if the viewmodel is hidden (dead) — keep near the eye line
      if (Number.isFinite(m.x) && m.lengthSq() > 0.0001) return { x: m.x, y: m.y, z: m.z };
    }
    return { x: a.x + f.x * 0.62 + rx * 0.13, y: eye + f.y * 0.62 - 0.13, z: a.z + f.z * 0.62 + rz * 0.13 };
  }

  private performShot(a: Actor): void {
    const def = WEAPONS[a.weapon];
    const now = this.now;
    const isBot = !a.isPlayer;
    const eye = actorEyeY(a);
    const yaw = a.yaw + a.recoilYaw + a.flinchYaw;
    const pitch = clamp(a.pitch + a.recoilPitch + a.flinchPitch, -1.5, 1.5);
    const speed = Math.hypot(a.vx, a.vz);
    const speedRatio = clamp(speed / PLAYER_CFG.sprintSpeed, 0, 1);
    const extra = isBot && a.bot ? a.bot.tuning.botSpreadDeg : 0;
    const spreadDeg = spreadFor(def, a.adsT, speedRatio, a.grounded, a.bloom) + extra;
    const dir = dirFromAngles(yaw, pitch);
    // Cone perturbation
    const cone = spreadDeg * DEG;
    if (cone > 1e-5) {
      const ang = Math.sqrt(this.rng.next()) * cone;
      const roll = this.rng.next() * Math.PI * 2;
      const rx = Math.cos(yaw), rz = -Math.sin(yaw);
      const upX = Math.cos(yaw) * Math.sin(pitch) * 1, upY = Math.cos(pitch), upZ = -Math.sin(yaw) * Math.sin(pitch);
      const ox = Math.cos(ang), oy = Math.sin(ang);
      const cx = dir.x;
      const cy = dir.y;
      const cz = dir.z;
      // orthonormal-ish basis around dir
      const ux = upX, uy = upY, uz = upZ;
      const rxv = rx, ryv = 0, rzv = rz;
      const c = Math.cos(roll), s = Math.sin(roll);
      dir.x = cx * ox + (rxv * c + ux * s) * oy;
      dir.y = cy * ox + (ryv * c + uy * s) * oy;
      dir.z = cz * ox + (rzv * c + uz * s) * oy;
      const l = Math.hypot(dir.x, dir.y, dir.z) || 1;
      dir.x /= l; dir.y /= l; dir.z /= l;
    }

    const res = resolveShot(a.x, eye, a.z, dir.x, dir.y, dir.z, 140, MAP_AABBS, this.toShotTargets(), a.team, a.id);

    // Weapon state
    a.mag--;
    a.shotIndex++;
    a.lastShotAt = now;
    a.lastFiredAt = now;
    a.lastShotClock = now;
    a.pingedUntil = now + 1.6;
    const rk = recoilFor(def, a.shotIndex - 1, a.adsT);
    a.recoilPitch += rk.pitch;
    a.recoilYaw += rk.yaw * (isBot ? 0.55 : 1);
    a.recoilLastAt = now;
    a.bloom = Math.min(def.bloomMax, a.bloom + def.bloomPerShot);
    a.nextFireAt = now + fireInterval(def) * (isBot ? 1.08 : 1) + (isBot ? this.rng.range(0, 0.012) : 0);
    a.fireKick = 1;

    // Presentation
    const m = this.muzzlePos(a);
    this.deps.effects.muzzleFlash(m.x, m.y, m.z, a.isPlayer ? 0.3 : 0.5);
    this.deps.effects.tracer(m.x, m.y, m.z, res.x, res.y, res.z, a.isPlayer ? 0xffe2ae : 0xffb26e);
    this.deps.audio.play(def.sfx, a.isPlayer
      ? { gain: 0.82, rate: 1 + (this.rng.next() - 0.5) * 0.04 }
      : { pos: { x: a.x, y: eye, z: a.z }, gain: 0.7, rate: 0.96 + this.rng.next() * 0.08 });
    this.emitNoise(a.x, a.z, HEARING_CFG.shot, a.id);

    if (a.isPlayer) {
      this.addTrauma(def.shake);
      this.deps.viewmodel.fire(def.kickBack, def.kickRot, (this.rng.next() - 0.5) * def.kickRot * 1.2);
      const rx = Math.cos(a.yaw), rz = -Math.sin(a.yaw);
      const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw);
      this.deps.effects.shell(m.x - fx * 0.12 + rx * 0.06, eye - 0.1, m.z - fz * 0.12 + rz * 0.06, rx, 0, rz);
    }

    if (res.kind === 'world') {
      this.deps.effects.impact(res.x, res.y, res.z, res.nx, res.ny, res.nz, 'world');
    } else if (res.kind === 'actor') {
      const tgt = this.actors.find((t) => t.id === res.targetId);
      if (tgt) {
        this.deps.effects.impact(res.x, res.y, res.z, res.nx, res.ny, res.nz, 'flesh');
        const base = damageAtRange(def, res.t) * (res.head ? def.headMult : 1);
        this.applyDamage(tgt, base, a, def.name, res.head);
      }
    }
  }

  // ---------------------------------------------------------------- damage & death

  addTrauma(v: number): void {
    const scaled = v * (this.deps.settings.reduceShake ? 0.35 : 1);
    this.trauma = Math.min(1, this.trauma + scaled);
  }

  applyDamage(target: Actor, amount: number, attacker: Actor | null, weaponName: string, head: boolean): void {
    if (!target.alive || this.match.phase === 'ended') return;
    const now = this.now;
    if (now < target.protectedUntil) {
      if (attacker?.isPlayer) {
        this.deps.audio.play('hit_armor');
        this.deps.hooks.onLocalHit({ target, head, killed: false, armor: true });
      }
      return;
    }
    const dmg = Math.max(1, Math.round(amount));
    target.hp -= dmg;
    target.lastDamageAt = now;
    if (attacker && attacker.id !== target.id) {
      target.lastAttackerId = attacker.id;
      target.lastAttackerAt = now;
      const prev = target.damageLog.get(attacker.id);
      target.damageLog.set(attacker.id, { amount: (prev?.amount ?? 0) + dmg, time: now });
      // Capped directional flinch
      const dx = attacker.x - target.x;
      const dz = attacker.z - target.z;
      const rightDot = dx * Math.cos(target.yaw) + dz * -Math.sin(target.yaw);
      const fl = Math.min(0.03, FLINCH_CFG.perDamage * dmg * 0.35) + (head ? 0.012 : 0);
      target.flinchYaw = clamp(target.flinchYaw + rightDot * fl, -FLINCH_CFG.maxYaw, FLINCH_CFG.maxYaw);
      target.flinchPitch = clamp(target.flinchPitch + fl, -FLINCH_CFG.maxPitch, FLINCH_CFG.maxPitch);
      target.flinchHoldUntil = now + FLINCH_CFG.holdSec;
    }

    const killed = target.hp <= 0;

    if (target.isPlayer) {
      const dirX = attacker ? attacker.x - target.x : 0;
      const dirZ = attacker ? attacker.z - target.z : 0;
      this.damageDirs.push({ dx: dirX, dz: dirZ, t: now });
      if (this.damageDirs.length > 6) this.damageDirs.shift();
      this.addTrauma(0.16 + Math.min(0.3, dmg * 0.004));
      this.deps.audio.play('hurt', { gain: 0.6 });
      this.deps.hooks.onPlayerDamaged({ attacker, amount: dmg, dirX, dirZ, head });
    } else if (attacker?.isPlayer) {
      const armorNote = false;
      this.deps.audio.play(killed ? 'kill' : head ? 'headshot' : 'hit', { important: true });
      this.deps.hooks.onLocalHit({ target, head, killed, armor: armorNote });
      if (killed) this.hitstopT = Math.min(MATCH_CFG.hitstopSec, 0.036);
      this.deps.audio.duckMusic(0.5, 0.35);
    }

    if (killed) {
      this.killActor(target, attacker, weaponName, head);
    } else if (attacker?.isPlayer) {
      // hitmarker handled above
    }
  }

  private killActor(victim: Actor, killer: Actor | null, weaponName: string, headshot: boolean): void {
    const now = this.now;
    victim.alive = false;
    victim.hp = 0;
    victim.respawnAt = now + MATCH_CFG.respawnSec;
    victim.deadT = 0;
    victim.sprinting = false;
    victim.adsHeld = false;
    victim.adsT = 0;
    victim.reloading = false;
    victim.vx = 0; victim.vz = 0;
    victim.streak.onDeath();
    if (victim.bot) {
      victim.bot.targetId = null;
      victim.bot.path = null;
      victim.bot.burstLeft = 0;
    }

    let winner: Team | null = null;
    if (killer && killer.team !== victim.team) {
      winner = this.match.recordKill(killer.id, victim.id, headshot, weaponName);
    } else {
      this.match.recordKill(null, victim.id, headshot, weaponName);
    }

    // Assists
    for (const [aid, rec] of victim.damageLog) {
      if (killer && aid === killer.id) continue;
      if (now - rec.time > MATCH_CFG.assistWindowSec || rec.amount < MATCH_CFG.assistMinDamage) continue;
      const assistant = this.actors.find((a) => a.id === aid);
      if (!assistant || assistant.team === victim.team) continue;
      this.match.recordAssist(aid);
      const earned = assistant.streak.addAssist();
      if (assistant.isPlayer) {
        this.deps.hooks.onAssist(assistant);
        this.deps.audio.play('hit', { gain: 0.6 });
      }
      if (earned.length) this.onStreakEarned(assistant, earned);
    }
    victim.damageLog.clear();

    if (killer && killer.team !== victim.team) {
      const earned = killer.streak.addKill(headshot);
      if (earned.length) this.onStreakEarned(killer, earned);
    }

    // Mirror stats to actors
    for (const a of this.actors) {
      const c = this.match.byId(a.id);
      if (c) { a.kills = c.kills; a.deaths = c.deaths; a.assists = c.assists; }
    }

    this.deps.hooks.onKill({ killer, victim, headshot, weapon: weaponName, winner });
    if (victim.isPlayer) this.deps.hooks.onPlayerDied(killer);
  }

  private onStreakEarned(actor: Actor, ids: StreakId[]): void {
    this.deps.hooks.onStreak({ actor, kind: 'earned', ids });
    if (actor.isPlayer) this.deps.audio.play('uav_ready');
  }

  // ---------------------------------------------------------------- respawn

  private pickSpawn(team: Team): { x: number; z: number; yaw: number } {
    const spawns = SPAWNS[team];
    let best = spawns[0];
    let bestScore = -Infinity;
    for (const sp of spawns) {
      let minEnemy = 45;
      let minAlly = 12;
      for (const a of this.actors) {
        if (!a.alive) continue;
        const d = dist2(sp.x, sp.z, a.x, a.z);
        if (a.team === team) minAlly = Math.min(minAlly, d);
        else minEnemy = Math.min(minEnemy, d);
      }
      // Favour points far from living enemies and clear of living teammates.
      const score = Math.min(minEnemy, 40) + Math.min(minAlly, 7) * 0.7 + this.rng.next() * 1.5;
      if (score > bestScore) { bestScore = score; best = sp; }
    }
    const p = resolvePenetration(best.x, best.z, 0.38, MAP_AABBS);
    return { x: p.x, z: p.z, yaw: best.yaw };
  }

  private updateRespawns(): void {
    for (const a of this.actors) {
      if (a.alive) continue;
      if (this.now < a.respawnAt) continue;
      this.respawn(a);
    }
  }

  private respawn(a: Actor): void {
    const sp = this.pickSpawn(a.team);
    this.placeAtSpawn(a, sp.x, sp.z, sp.yaw);
    a.protectedUntil = this.now + MATCH_CFG.spawnProtectionSec;
    a.streak.onDeath();
    if (a.isPlayer) {
      const fx = loadoutEffects(this.playerLoadout);
      const def = WEAPONS[this.playerLoadout.primary];
      a.weapon = this.playerLoadout.primary;
      a.mag = def.mag;
      a.reserve = Math.round(def.reserve * fx.ammoMult);
      a.altWeapon = this.playerLoadout.pistol ? 'pistol' : null;
      a.altMag = this.playerLoadout.pistol ? WEAPONS.pistol.mag : 0;
      a.altReserve = this.playerLoadout.pistol ? Math.round(WEAPONS.pistol.reserve * fx.ammoMult) : 0;
      a.frags = this.playerLoadout.frag ? 1 : 0;
      a.flashes = this.playerLoadout.flash ? 1 : 0;
      a.reloadMult = fx.reloadMult;
      a.hearingMult = fx.hearingMult;
      a.regenDelay = fx.regenDelay;
      this.prevFireHeld = this.deps.input.fireHeld;
      this.blindUntil = 0;
      this.blindStrength = 0;
      this.trauma = 0;
      this.deps.hooks.onPlayerRespawn();
    } else {
      const def = WEAPONS[a.weapon];
      a.mag = def.mag;
      a.reserve = def.reserve;
      a.frags = 1;
      a.flashes = 0;
      if (a.bot) {
        a.bot.wpIndex = a.bot.slot % a.bot.waypoints.length;
        a.bot.state = 'patrol';
        a.bot.blindUntil = 0;
      }
    }
  }

  // ---------------------------------------------------------------- projectiles

  throwGrenade(a: Actor, kind: 'frag' | 'flash', tx?: number, tz?: number): void {
    const now = this.now;
    if (!a.alive || now < a.nextGrenadeAt || !a.grounded) return;
    if (kind === 'frag' && a.frags <= 0) return;
    if (kind === 'flash' && a.flashes <= 0) return;
    const slot = this.projectiles.find((p) => !p.active);
    if (!slot) return;
    a.nextGrenadeAt = now + 0.9;
    if (kind === 'frag') a.frags--; else a.flashes--;
    const cfg = GRENADE_CFG[kind];
    const eye = actorEyeY(a);
    const isBotThrow = tx !== undefined && tz !== undefined;
    let yaw: number;
    let pitch: number;
    if (isBotThrow) {
      yaw = Math.atan2(-(tx! - a.x), -(tz! - a.z));
      pitch = 0.52;
    } else {
      yaw = a.yaw + a.recoilYaw;
      pitch = clamp(a.pitch + 0.16, -1.1, 0.95);
    }
    const dir = dirFromAngles(yaw, pitch);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    slot.active = true;
    slot.kind = kind;
    slot.ownerId = a.id;
    slot.team = a.team;
    slot.x = a.x + dir.x * 0.45 + rx * 0.18;
    slot.y = eye - 0.12 + dir.y * 0.3;
    slot.z = a.z + dir.z * 0.45 + rz * 0.18;
    slot.vx = dir.x * cfg.throwSpeed;
    slot.vy = dir.y * cfg.throwSpeed + 0.9;
    slot.vz = dir.z * cfg.throwSpeed;
    slot.fuseAt = now + cfg.fuseSec;
    slot.bounceAt = 0;
    slot.mesh.position.set(slot.x, slot.y, slot.z);
    slot.mesh.visible = true;
    (slot.mesh.material as THREE.MeshStandardMaterial).color.setHex(kind === 'frag' ? 0x1b2025 : 0x9aa0a2);
    (slot.mesh.material as THREE.MeshStandardMaterial).emissive.setHex(kind === 'flash' ? 0x333638 : 0x1a0e04);
    this.deps.audio.play('pin', a.isPlayer ? { gain: 0.6 } : { pos: { x: a.x, y: eye, z: a.z }, gain: 0.5 });
  }

  private updateProjectiles(dt: number): void {
    for (const p of this.projectiles) {
      if (!p.active) continue;
      const cfg = GRENADE_CFG[p.kind];
      const isFrag = p.kind === 'frag';
      p.vy -= (isFrag ? GRENADE_CFG.frag.gravity : GRENADE_CFG.flash.gravity) * dt;
      const mv = moveHorizontal(p.x, p.y - 0.07, p.z, p.vx * dt, p.vz * dt, 0.1, 0.14, 0.02, MAP_AABBS, RAMPS);
      if (mv.hitX) { p.vx *= -0.45; p.bounceAt = this.now + 0.1; }
      if (mv.hitZ) { p.vz *= -0.45; p.bounceAt = this.now + 0.1; }
      p.x = mv.x;
      p.z = mv.z;
      const g = groundHeightAt(p.x, p.z, p.y, MAP_AABBS, RAMPS, 0.3) + 0.075;
      let ny = p.y + p.vy * dt;
      if (ny <= g) {
        ny = g;
        const speed = Math.abs(p.vy);
        if (speed > 1.2) {
          p.vy = speed * (isFrag ? GRENADE_CFG.frag.bounce : GRENADE_CFG.flash.bounce);
          if (this.now >= p.bounceAt) {
            p.bounceAt = this.now + 0.12;
            this.deps.audio.play('bounce', { pos: { x: p.x, y: p.y, z: p.z }, gain: Math.min(0.9, 0.25 + speed * 0.06) });
          }
        } else {
          p.vy = 0;
        }
        const fr = isFrag ? GRENADE_CFG.frag.friction : GRENADE_CFG.flash.friction;
        p.vx *= fr * 0.92;
        p.vz *= fr * 0.92;
      }
      p.y = ny;
      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.rotation.x += dt * 6;
      p.mesh.rotation.z += dt * 4;
      if (this.now >= p.fuseAt) {
        p.active = false;
        p.mesh.visible = false;
        if (isFrag) this.detonateFrag(p);
        else this.detonateFlash(p);
      }
    }
  }

  private detonateFrag(p: Projectile): void {
    const cfg = GRENADE_CFG.frag;
    const owner = this.actors.find((a) => a.id === p.ownerId) ?? null;
    const cx = p.x, cy = p.y + 0.1, cz = p.z;
    this.deps.effects.explosion(cx, cy, cz, cfg.radius);
    this.deps.audio.play('explosion', { pos: { x: cx, y: cy, z: cz }, gain: 1.1 });
    const pd = dist2(this.player.x, this.player.z, cx, cz);
    if (pd < 22) this.addTrauma(clamp(1 - pd / 22, 0, 1) * 0.55);
    for (const a of this.actors) {
      if (!a.alive) continue;
      const ax = a.x, ay = a.y + 0.9 - a.crouchT * 0.3, az = a.z;
      const d = Math.sqrt((ax - cx) ** 2 + (ay - cy) ** 2 + (az - cz) ** 2);
      if (d > cfg.radius) continue;
      if (!segmentClear(cx, cy + 0.2, cz, ax, ay, az, MAP_AABBS)) continue;
      const t = clamp(1 - d / cfg.radius, 0, 1);
      let dmg = Math.max(cfg.minDamage, cfg.maxDamage * Math.pow(t, 1.15));
      if (owner && a.id === owner.id) dmg *= 0.65;
      this.applyDamage(a, dmg, owner, 'FRAG', false);
    }
  }

  private detonateFlash(p: Projectile): void {
    const cfg = GRENADE_CFG.flash;
    const owner = this.actors.find((a) => a.id === p.ownerId) ?? null;
    const cx = p.x, cy = p.y + 0.1, cz = p.z;
    this.deps.effects.flashBurst(cx, cy + 0.2, cz);
    this.deps.audio.play('flash_pop', { pos: { x: cx, y: cy, z: cz }, gain: 1.0 });
    for (const a of this.actors) {
      if (!a.alive) continue;
      const eye = actorEyeY(a);
      const dx = cx - a.x, dy = cy - eye, dz = cz - a.z;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d > cfg.radius) continue;
      if (!segmentClear(a.x, eye, a.z, cx, cy + 0.15, cz, MAP_AABBS)) continue;
      const yaw = a.yaw + a.recoilYaw + a.flinchYaw;
      const pitch = a.pitch + a.recoilPitch + a.flinchPitch;
      const f = dirFromAngles(yaw, pitch);
      const inv = 1 / Math.max(0.001, d);
      const facing = (f.x * dx + f.y * dy + f.z * dz) * inv;
      const facingFactor = facing > cfg.lookDot ? 1 : facing > 0 ? cfg.sideFactor : cfg.backFactor;
      let intensity = clamp((1 - (d / cfg.radius) * 0.72) * facingFactor, 0, 1);
      if (intensity <= 0.02) continue;
      if (a.isPlayer) {
        if (this.deps.settings.reduceFlash) intensity *= cfg.dimFactor;
        const duration = cfg.durationSec * Math.max(0.25, intensity);
        if (this.now + duration * 0.5 > this.blindUntil) {
          this.blindUntil = this.now + duration;
          this.blindStart = this.now;
          this.blindTotal = duration;
          this.blindStrength = intensity;
        }
        this.deps.hooks.onFlashLocal(intensity, duration);
      } else {
        const duration = cfg.durationSec * Math.max(0.2, intensity) * 0.85;
        flashBot(a, this.now + duration, intensity);
      }
    }
    void owner;
  }

  // ---------------------------------------------------------------- queries used by HUD

  playerBlindAlpha(): number {
    if (this.now >= this.blindUntil) return 0;
    const elapsed = this.now - this.blindStart;
    const hold = this.blindTotal * GRENADE_CFG.flash.holdRatio;
    if (elapsed <= hold) return clamp(this.blindStrength, 0, 1);
    const t = 1 - (elapsed - hold) / Math.max(0.001, this.blindTotal - hold);
    return clamp(this.blindStrength * t, 0, 1);
  }

  revealUntil(): number {
    return this.player.streak.revealUntil;
  }

  activeStreakId(): StreakId | null {
    return this.player.streak.active?.id ?? null;
  }

  // ---------------------------------------------------------------- presentation sync (render rate)

  /** Interpolate actor views, viewmodel, camera and decay visual-only timers. Returns eye position for audio listener. */
  syncVisual(dtReal: number, alpha: number, visualTime: number, camera: THREE.PerspectiveCamera): void {
    const a = clamp(alpha, 0, 1);
    const hitstopped = this.hitstopT > 0;
    if (hitstopped) this.hitstopT = Math.max(0, this.hitstopT - dtReal);
    const vdt = dtReal * (hitstopped ? 0.25 : 1);

    // Bot / actor views
    for (const act of this.actors) {
      if (!act.view) continue;
      const ix = lerp(act.prevX, act.x, a);
      const iy = lerp(act.prevY, act.y, a);
      const iz = lerp(act.prevZ, act.z, a);
      const iyaw = act.prevYaw + angleDelta(act.prevYaw, act.yaw) * a;
      const ipitch = act.pitch + act.recoilPitch + act.flinchPitch;
      const speed = Math.hypot(act.vx, act.vz);
      act.view.update({
        x: ix, y: iy, z: iz, yaw: iyaw, pitch: ipitch,
        alive: act.alive, speed, adsT: act.adsT, crouch: act.crouchT > 0.5,
        reloading: act.reloading, sprinting: act.sprinting, fireKick: act.fireKick,
        airborne: !act.grounded,
      }, vdt);
    }

    // Player viewmodel
    const p = this.player;
    if (this.deps.viewmodel.weaponId !== p.weapon) this.deps.viewmodel.setWeapon(p.weapon);
    const def = WEAPONS[p.weapon];
    const reloadFrac = p.reloading ? clamp((this.now - p.reloadStart) / Math.max(0.05, p.reloadEnd - p.reloadStart), 0, 1) : -1;
    this.deps.viewmodel.update(vdt, {
      adsT: p.adsT,
      sprinting: p.sprinting,
      reloading: p.reloading,
      reloadFrac,
      speed: Math.hypot(p.vx, p.vz),
      grounded: p.grounded,
      lookDX: this.lookRadX,
      lookDY: this.lookRadY,
      landDip: p.landDip,
      alive: p.alive && this.match.phase !== 'ended',
      switchT: p.switchT,
      visible: this.match.phase !== 'ended',
    });
    this.lookRadX = 0;
    this.lookRadY = 0;
    void def;

    // Camera
    const eye = 1.62 - p.crouchT * 0.5;
    let cx = lerp(p.prevX, p.x, a);
    let cy = lerp(p.prevY, p.y, a) + eye;
    let cz = lerp(p.prevZ, p.z, a);
    if (!p.alive) {
      const fall = clamp(p.deadT / 0.6, 0, 1);
      cy -= fall * 0.95;
    }
    const amp = this.trauma * this.trauma * (this.deps.settings.reduceShake ? 0.4 : 1);
    const t = visualTime;
    const nx = Math.sin(t * 37.1 + 1.3) * 0.6 + Math.sin(t * 61.7) * 0.4;
    const ny = Math.sin(t * 43.3 + 0.4) * 0.6 + Math.sin(t * 53.9 + 2.1) * 0.4;
    const nr = Math.sin(t * 29.3 + 2.6) * 0.7 + Math.sin(t * 47.1) * 0.3;
    camera.position.set(cx + amp * 0.035 * nx, cy + amp * 0.03 * ny, cz);
    camera.rotation.order = 'YXZ';
    const baseYaw = p.prevYaw + angleDelta(p.prevYaw, p.yaw) * a;
    const basePitch = p.prevPitch + (p.pitch - p.prevPitch) * a;
    const yaw = baseYaw + p.recoilYaw + p.flinchYaw + amp * 0.016 * nx;
    const pitch = clamp(basePitch + p.recoilPitch + p.flinchPitch + amp * 0.016 * ny, -1.55, 1.55);
    const roll = (p.alive ? 0 : -0.42 * clamp(p.deadT / 0.5, 0, 1)) + amp * 0.02 * nr;
    camera.rotation.set(pitch, yaw, roll);

    const targetFov = this.deps.settings.fov * lerp(1, def.zoom, p.adsT);
    if (Math.abs(targetFov - this.lastFov) > 0.02) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
      this.lastFov = targetFov;
    }
  }

  // ---------------------------------------------------------------- debug helpers

  debugTeleport(x: number, z: number, layer: 0 | 1 = 0): void {
    const p = this.player;
    const cl = resolvePenetration(x, z, p.radius, MAP_AABBS);
    p.x = cl.x; p.z = cl.z; p.y = layer === 1 ? 3.2 : 0;
    p.prevX = p.x; p.prevY = p.y; p.prevZ = p.z;
    p.vx = 0; p.vy = 0; p.vz = 0; p.grounded = true;
  }

  debugDamage(target: number | 'player', amount: number, opts: { head?: boolean; killer?: number } = {}): void {
    const tgt = target === 'player' ? this.player : this.actors.find((a) => a.id === target);
    if (!tgt || !tgt.alive) return;
    const killer = opts.killer !== undefined ? this.actors.find((a) => a.id === opts.killer) ?? null
      : tgt.isPlayer ? this.actors.find((a) => a.team !== tgt.team && a.alive) ?? null : this.player;
    tgt.protectedUntil = Math.min(tgt.protectedUntil, this.now);
    const dmg = amount * (opts.head ? WEAPONS.ar.headMult : 1);
    this.applyDamage(tgt, dmg, killer && killer.id !== tgt.id ? killer : null, 'DEBUG', !!opts.head);
  }

  debugScore(team: Team, kills: number): void {
    if (this.match.phase !== 'playing') return;
    const add = Math.max(0, Math.floor(kills));
    this.match.scores[team] = Math.min(this.match.killsToWin, this.match.scores[team] + add);
    const scorer = this.match.combatants.find((c) => c.team === team);
    if (scorer) {
      scorer.kills += add;
      scorer.score += add * 100;
    }
    if (this.match.scores[team] >= this.match.killsToWin) {
      this.match.phase = 'ended';
      this.match.winner = team;
    }
    for (const a of this.actors) {
      const c = this.match.byId(a.id);
      if (c) { a.kills = c.kills; a.deaths = c.deaths; a.assists = c.assists; }
    }
  }

  /** Force-finish the match (debug / tests). */
  debugFinish(): void {
    if (this.match.phase === 'playing') {
      const w: Team = this.match.scores[0] >= this.match.scores[1] ? 0 : 1;
      this.match.scores[w] = Math.max(this.match.scores[w], this.match.killsToWin);
      (this.match as unknown as { finish(w: Team | null): void }).finish(w);
    }
  }

  // ---------------------------------------------------------------- cleanup

  dispose(): void {
    const scene = this.deps.world.scene;
    for (const a of this.actors) {
      if (a.view) {
        a.view.dispose(scene);
        a.view = null;
      }
    }
    for (const p of this.projectiles) {
      scene.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    this.projectiles[0]?.mesh.geometry.dispose();
    this.projectiles = [];
  }
}
