// Weapon definitions and pure ballistics math (damage falloff, TTK, spread, recoil).

export type WeaponId = 'ar' | 'smg' | 'pistol';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  cls: string;
  auto: boolean;
  rpm: number;
  mag: number;
  reserve: number;
  reloadTime: number;
  adsTime: number;
  damage: number;
  rangeStart: number;
  rangeEnd: number;
  minDamage: number;
  headMult: number;
  spreadHip: number;
  spreadAds: number;
  spreadMove: number;
  spreadAir: number;
  bloomPerShot: number;
  bloomMax: number;
  bloomRecover: number;
  recoilPitch: number;
  recoilYaw: readonly number[];
  recoilAdsScale: number;
  recoilRecover: number;
  kickBack: number;
  kickRot: number;
  shake: number;
  zoom: number;
  adsMove: number;
  points: number;
  sfx: 'ar' | 'smg' | 'pistol';
  desc: string;
}

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  ar: {
    id: 'ar',
    name: 'VK-7 CARBINE',
    cls: 'ASSAULT RIFLE',
    auto: true,
    rpm: 600,
    mag: 30,
    reserve: 120,
    reloadTime: 2.1,
    adsTime: 0.2,
    damage: 25,
    rangeStart: 32,
    rangeEnd: 56,
    minDamage: 18,
    headMult: 1.5,
    spreadHip: 1.7,
    spreadAds: 0.22,
    spreadMove: 0.6,
    spreadAir: 1.5,
    bloomPerShot: 0.24,
    bloomMax: 2.6,
    bloomRecover: 4.5,
    recoilPitch: 0.74,
    recoilYaw: [0.06, -0.14, 0.2, -0.08, 0.24, -0.2, 0.1, -0.16, 0.26, -0.06],
    recoilAdsScale: 0.72,
    recoilRecover: 7,
    kickBack: 0.045,
    kickRot: 0.03,
    shake: 0.07,
    zoom: 0.7,
    adsMove: 0.62,
    points: 2,
    sfx: 'ar',
    desc: '4-shot kill to 32m. 600rpm, controllable climb. The all-rounder.',
  },
  smg: {
    id: 'smg',
    name: 'P-9 WASP',
    cls: 'SUBMACHINE GUN',
    auto: true,
    rpm: 900,
    mag: 30,
    reserve: 150,
    reloadTime: 1.8,
    adsTime: 0.14,
    damage: 20,
    rangeStart: 12,
    rangeEnd: 28,
    minDamage: 9,
    headMult: 1.5,
    spreadHip: 1.15,
    spreadAds: 0.32,
    spreadMove: 0.5,
    spreadAir: 1.2,
    bloomPerShot: 0.26,
    bloomMax: 2.8,
    bloomRecover: 5,
    recoilPitch: 0.52,
    recoilYaw: [-0.1, 0.26, -0.2, 0.3, -0.28, 0.18, -0.12, 0.24, -0.22, 0.1],
    recoilAdsScale: 0.78,
    recoilRecover: 7.5,
    kickBack: 0.035,
    kickRot: 0.024,
    shake: 0.055,
    zoom: 0.82,
    adsMove: 0.72,
    points: 2,
    sfx: 'smg',
    desc: '5-shot kill inside 12m, steep falloff past 20m. 900rpm, fast ADS.',
  },
  pistol: {
    id: 'pistol',
    name: 'M12 SIDEARM',
    cls: 'SEMI-AUTO PISTOL',
    auto: false,
    rpm: 460,
    mag: 15,
    reserve: 60,
    reloadTime: 1.35,
    adsTime: 0.12,
    damage: 34,
    rangeStart: 18,
    rangeEnd: 40,
    minDamage: 22,
    headMult: 1.5,
    spreadHip: 0.9,
    spreadAds: 0.18,
    spreadMove: 0.45,
    spreadAir: 1.3,
    bloomPerShot: 0.5,
    bloomMax: 2,
    bloomRecover: 6,
    recoilPitch: 1.5,
    recoilYaw: [0.12, -0.2, 0.22, -0.12],
    recoilAdsScale: 0.8,
    recoilRecover: 8,
    kickBack: 0.05,
    kickRot: 0.05,
    shake: 0.08,
    zoom: 0.8,
    adsMove: 0.85,
    points: 1,
    sfx: 'pistol',
    desc: '3-shot body, 2-shot headshot. 15-round magazine, stays out of sprint.',
  },
};

export const WEAPON_IDS: readonly WeaponId[] = ['ar', 'smg', 'pistol'];
export const PRIMARY_IDS: readonly WeaponId[] = ['ar', 'smg'];

export function isWeaponId(v: unknown): v is WeaponId {
  return v === 'ar' || v === 'smg' || v === 'pistol';
}

export function fireInterval(def: WeaponDef): number {
  return 60 / def.rpm;
}

export function damageAtRange(def: WeaponDef, dist: number): number {
  if (dist <= def.rangeStart) return def.damage;
  if (dist >= def.rangeEnd) return def.minDamage;
  const t = (dist - def.rangeStart) / (def.rangeEnd - def.rangeStart);
  return def.damage + (def.minDamage - def.damage) * t;
}

export function shotsToKill(def: WeaponDef, dist: number, head: boolean, hp = 100): number {
  const dmg = damageAtRange(def, dist) * (head ? def.headMult : 1);
  return Math.max(1, Math.ceil(hp / dmg - 1e-9));
}

/** Theoretical time from first shot to kill (ms), firing as fast as allowed. */
export function ttkMs(def: WeaponDef, dist: number, head: boolean, hp = 100): number {
  const shots = shotsToKill(def, dist, head, hp);
  return Math.round((shots - 1) * fireInterval(def) * 1000 * 100) / 100;
}

/** Current cone half-angle in degrees for a shot. */
export function spreadFor(
  def: WeaponDef, adsT: number, speedRatio: number, grounded: boolean, bloom: number,
): number {
  const base = def.spreadHip + (def.spreadAds - def.spreadHip) * adsT;
  const move = speedRatio * def.spreadMove * (1 - 0.55 * adsT);
  const air = grounded ? 0 : def.spreadAir * (1 - 0.5 * adsT);
  return Math.max(0.02, base + move + air + Math.min(bloom, def.bloomMax));
}

/** Recoil impulse (radians) for shot index `n` (0-based). */
export function recoilFor(def: WeaponDef, n: number, adsT: number): { pitch: number; yaw: number } {
  const scale = (1 - (1 - def.recoilAdsScale) * adsT) * (Math.PI / 180);
  const pitchKick = def.recoilPitch * (n < 4 ? 1 : 0.78);
  const yawKick = def.recoilYaw[n % def.recoilYaw.length];
  return { pitch: pitchKick * scale, yaw: yawKick * scale };
}

export function reloadTimeFor(def: WeaponDef, reloadMult: number): number {
  return def.reloadTime * reloadMult;
}

export function reserveFor(def: WeaponDef, ammoMult: number): number {
  return Math.round(def.reserve * ammoMult);
}
