// BLACKLINE — global tuning. Every gameplay number lives here or in sim/weapons.ts.

export type Team = 0 | 1;
export type Difficulty = 'rookie' | 'regular' | 'veteran';
export type Quality = 'low' | 'medium' | 'high';
export type StreakId = 'uav' | 'skyeye';
export type PerkId = 'fastReload' | 'quiet' | 'extraAmmo' | 'regen';

export const TEAM_NAMES: readonly [string, string] = ['NIGHTJAR', 'EMBER'];
export const TEAM_COLORS: readonly [string, string] = ['#7fb4c9', '#e0663a'];
export const TEAM_COLORS_CSS: readonly [string, string] = ['#7fb4c9', '#e0663a'];

export const SIM_HZ = 60;
export const SIM_DT = 1 / SIM_HZ;
// Accumulator clamp + catch-up budget: keeps the fixed-step sim close to real time down to ~5 fps
// without letting a long stall snowball into a spiral of death.
export const MAX_FRAME_DT = 0.2;
export const MAX_STEPS_PER_FRAME = 12;

export const MATCH_CFG = {
  killsToWin: 60,
  durationSec: 480,
  respawnSec: 3,
  deploySec: 3,
  teamSize: 4,
  spawnProtectionSec: 1.5,
  assistWindowSec: 5,
  assistMinDamage: 25,
  hitstopSec: 0.04,
  scoreboardHoldSec: 0.2,
};

export const PLAYER_CFG = {
  maxHp: 100,
  radius: 0.38,
  height: 1.8,
  eye: 1.62,
  crouchEye: 1.12,
  walkSpeed: 4.6,
  sprintSpeed: 6.6,
  crouchSpeed: 2.5,
  jumpVel: 5.8,
  gravity: 19,
  stepHeight: 0.55,
  groundAccel: 14,
  airAccel: 2.4,
  regenDelay: 5,
  regenRate: 22,
  sprintOutDelay: 0.12,
  landShakeVel: 7.5,
};

export const FLINCH_CFG = {
  maxPitch: (2.6 * Math.PI) / 180,
  maxYaw: (1.9 * Math.PI) / 180,
  decay: 9,
  holdSec: 0.12,
  perDamage: 0.045,
};

export const GRENADE_CFG = {
  frag: {
    fuseSec: 1.5,
    radius: 6,
    maxDamage: 130,
    minDamage: 12,
    bounce: 0.42,
    friction: 0.55,
    throwSpeed: 13.5,
    upBoost: 0.2,
    gravity: 16,
    startFuseSec: 1.5,
  },
  flash: {
    fuseSec: 1.15,
    radius: 10,
    durationSec: 2.5,
    holdRatio: 0.55,
    lookDot: 0.3,
    sideFactor: 0.35,
    backFactor: 0.15,
    dimFactor: 0.45,
    throwSpeed: 14.5,
    upBoost: 0.24,
    gravity: 16,
    bounce: 0.35,
    friction: 0.5,
  },
};

export const STREAK_CFG = {
  kill: 100,
  headshotBonus: 25,
  assist: 50,
  uavThreshold: 500,
  skyeyeThreshold: 900,
  uavDuration: 8,
  uavSweepInterval: 2,
  uavSweepReveal: 1.25,
  skyeyeDuration: 10,
} as const;

export const HEARING_CFG = {
  sprint: 12,
  walk: 5,
  shot: 28,
  stepIntervalSprint: 0.3,
  stepIntervalWalk: 0.46,
};

export interface BotTuning {
  reaction: number;
  aimSigmaDeg: number;
  trackSigmaDeg: number;
  turnRateDeg: number;
  burstMin: number;
  burstMax: number;
  burstPause: number;
  headBias: number;
  moveSpeed: number;
  patrolSpeed: number;
  chaseSpeed: number;
  botSpreadDeg: number;
  retreatHp: number;
  repathCooldown: number;
  perceptionInterval: number;
  hearingMul: number;
  blindMul: number;
}

export const BOT_CFG: Record<Difficulty, BotTuning> = {
  rookie: {
    reaction: 0.6,
    aimSigmaDeg: 4.4,
    trackSigmaDeg: 2.6,
    turnRateDeg: 150,
    burstMin: 2,
    burstMax: 4,
    burstPause: 0.5,
    headBias: 0.04,
    moveSpeed: 2.9,
    patrolSpeed: 3.3,
    chaseSpeed: 3.9,
    botSpreadDeg: 1.3,
    retreatHp: 30,
    repathCooldown: 0.75,
    perceptionInterval: 5,
    hearingMul: 0.8,
    blindMul: 2.1,
  },
  regular: {
    reaction: 0.36,
    aimSigmaDeg: 2.9,
    trackSigmaDeg: 1.6,
    turnRateDeg: 235,
    burstMin: 4,
    burstMax: 6,
    burstPause: 0.32,
    headBias: 0.1,
    moveSpeed: 3.2,
    patrolSpeed: 3.7,
    chaseSpeed: 4.3,
    botSpreadDeg: 0.9,
    retreatHp: 38,
    repathCooldown: 0.5,
    perceptionInterval: 4,
    hearingMul: 1,
    blindMul: 1.65,
  },
  veteran: {
    reaction: 0.21,
    aimSigmaDeg: 1.8,
    trackSigmaDeg: 0.85,
    turnRateDeg: 330,
    burstMin: 5,
    burstMax: 8,
    burstPause: 0.22,
    headBias: 0.2,
    moveSpeed: 3.4,
    patrolSpeed: 3.9,
    chaseSpeed: 4.6,
    botSpreadDeg: 0.6,
    retreatHp: 45,
    repathCooldown: 0.35,
    perceptionInterval: 3,
    hearingMul: 1.15,
    blindMul: 1.4,
  },
};

export const FOV_CFG = { min: 70, max: 110, default: 85 };
export const SENS_CFG = { min: 0.2, max: 3, default: 1 };

export const AUDIO_CFG = { maxVoices: 28 };

export const QUALITY_CFG: Record<Quality, { dprCap: number; shadows: boolean; shadowMap: number; bloom: boolean; rain: number; env: boolean }> = {
  low: { dprCap: 1, shadows: false, shadowMap: 512, bloom: false, rain: 160, env: false },
  medium: { dprCap: 1.5, shadows: true, shadowMap: 1024, bloom: false, rain: 420, env: true },
  high: { dprCap: 2, shadows: true, shadowMap: 2048, bloom: true, rain: 640, env: true },
};

export const CALLSIGNS_FRIENDLY = ['ROOK', 'HALO', 'MOTH'];
export const CALLSIGNS_HOSTILE = ['VULTURE', 'CINDER', 'BRICK', 'TALON'];
export const PLAYER_CALLSIGN = 'NIGHTJAR-1';
