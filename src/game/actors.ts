// Operator rig (third-person) + procedural weapon models shared with the first-person viewmodel.

import * as THREE from 'three';
import { clamp } from '../util';
import type { WeaponId } from '../sim/weapons';
import { labelTexture } from './assets';

export interface WeaponMesh {
  group: THREE.Group;
  muzzle: THREE.Object3D;
  sight: { x: number; y: number; z: number };
  mag: THREE.Object3D | null;
  slide: THREE.Object3D | null;
}

interface GunMats {
  metal: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  poly: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  lens: THREE.MeshStandardMaterial;
}

function makeGunMats(accent = 0x8a8468): GunMats {
  return {
    metal: new THREE.MeshStandardMaterial({ color: 0x3a4249, roughness: 0.42, metalness: 0.72 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1d2227, roughness: 0.55, metalness: 0.55 }),
    poly: new THREE.MeshStandardMaterial({ color: 0x3a4147, roughness: 0.82, metalness: 0.15 }),
    accent: new THREE.MeshStandardMaterial({ color: accent, roughness: 0.7, metalness: 0.25 }),
    lens: new THREE.MeshStandardMaterial({ color: 0x1a1208, emissive: 0xff9a3c, emissiveIntensity: 1.1, roughness: 0.3 }),
  };
}

function part(
  parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material,
  x: number, y: number, z: number, rx = 0, ry = 0, rz = 0,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

/** Procedural weapon in metres. Barrel points down -Z; origin sits at the trigger/grip. */
export function buildWeaponMesh(id: WeaponId, accent?: number): WeaponMesh {
  const mats = makeGunMats(accent);
  const group = new THREE.Group();
  group.name = `weapon_${id}`;
  const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
  const C = (r: number, len: number, seg = 8) => new THREE.CylinderGeometry(r, r, len, seg);
  const mag = new THREE.Group();
  const muzzle = new THREE.Object3D();
  let slide: THREE.Object3D | null = null;
  const sight = { x: 0, y: 0.075, z: 0.03 };

  if (id === 'ar') {
    part(group, B(0.052, 0.072, 0.32), mats.metal, 0, 0.005, -0.03); // receiver
    part(group, B(0.03, 0.012, 0.36), mats.dark, 0, 0.047, -0.07); // top rail
    for (let i = 0; i < 7; i++) part(group, B(0.034, 0.006, 0.014), mats.dark, 0, 0.055, -0.22 + i * 0.05);
    part(group, B(0.046, 0.052, 0.25), mats.poly, 0, 0.0, -0.33); // handguard
    for (let i = 0; i < 4; i++) part(group, B(0.05, 0.014, 0.02), mats.dark, 0, -0.012, -0.26 - i * 0.05);
    part(group, C(0.0105, 0.13), mats.dark, 0, 0.004, -0.515, Math.PI / 2); // barrel
    part(group, B(0.03, 0.03, 0.065), mats.metal, 0, 0.004, -0.6); // muzzle brake
    part(group, B(0.044, 0.07, 0.035), mats.dark, 0, 0.004, -0.6); // brake vents
    // stock
    part(group, B(0.04, 0.05, 0.2), mats.poly, 0, -0.004, 0.2);
    part(group, B(0.046, 0.105, 0.03), mats.poly, 0, -0.02, 0.305);
    part(group, B(0.036, 0.075, 0.06), mats.accent, 0, -0.038, 0.11);
    // grip + trigger guard
    part(group, B(0.034, 0.105, 0.05), mats.poly, 0, -0.08, 0.055, 0.28);
    part(group, B(0.012, 0.008, 0.07), mats.dark, 0, -0.055, -0.01);
    part(group, B(0.008, 0.03, 0.008), mats.dark, 0, -0.04, 0.02);
    // magazine
    part(mag, B(0.03, 0.13, 0.058), mats.dark, 0, -0.065, 0, 0.14);
    part(mag, B(0.032, 0.02, 0.06), mats.accent, 0, -0.128, 0.012, 0.14);
    mag.position.set(0, -0.03, -0.095);
    group.add(mag);
    // sights
    part(group, B(0.03, 0.03, 0.022), mats.dark, 0, 0.066, 0.085); // rear block
    part(group, B(0.012, 0.022, 0.012), mats.dark, 0, 0.078, 0.032); // rear aperture
    part(group, B(0.006, 0.05, 0.008), mats.dark, -0.014, 0.07, 0.032);
    part(group, B(0.006, 0.05, 0.008), mats.dark, 0.014, 0.07, 0.032);
    part(group, B(0.006, 0.04, 0.008), mats.dark, 0, 0.07, -0.445); // front post
    part(group, B(0.026, 0.02, 0.02), mats.dark, 0, 0.056, -0.445);
    part(group, B(0.02, 0.012, 0.03), mats.lens, 0.032, 0.03, -0.12, 0, 0, 0); // status lens
    muzzle.position.set(0, 0.004, -0.64);
    sight.y = 0.078; sight.z = 0.032;
  } else if (id === 'smg') {
    part(group, B(0.054, 0.078, 0.25), mats.metal, 0, 0.004, -0.02);
    part(group, B(0.03, 0.012, 0.2), mats.dark, 0, 0.047, -0.05);
    part(group, B(0.05, 0.06, 0.13), mats.poly, 0, -0.002, -0.21);
    for (let i = 0; i < 4; i++) part(group, B(0.054, 0.016, 0.016), mats.dark, 0, -0.005, -0.17 - i * 0.028);
    part(group, C(0.011, 0.11), mats.dark, 0, 0.004, -0.33, Math.PI / 2);
    part(group, B(0.028, 0.028, 0.05), mats.metal, 0, 0.004, -0.4);
    // folded wire stock
    part(group, B(0.012, 0.012, 0.24), mats.dark, 0.03, 0.0, 0.12);
    part(group, B(0.012, 0.012, 0.24), mats.dark, -0.03, 0.0, 0.12);
    part(group, B(0.075, 0.07, 0.016), mats.poly, 0, -0.01, 0.245);
    // grip
    part(group, B(0.034, 0.1, 0.048), mats.poly, 0, -0.075, 0.05, 0.24);
    part(group, B(0.012, 0.008, 0.065), mats.dark, 0, -0.052, -0.005);
    // vertical magazine
    part(mag, B(0.028, 0.19, 0.042), mats.dark, 0, -0.1, 0);
    part(mag, B(0.03, 0.02, 0.046), mats.accent, 0, -0.195, 0);
    mag.position.set(0, -0.028, -0.085);
    group.add(mag);
    // red-dot style optic
    part(group, B(0.034, 0.024, 0.06), mats.dark, 0, 0.062, 0.02);
    part(group, B(0.006, 0.03, 0.008), mats.dark, -0.017, 0.08, -0.005);
    part(group, B(0.006, 0.03, 0.008), mats.dark, 0.017, 0.08, -0.005);
    part(group, B(0.006, 0.03, 0.008), mats.dark, -0.017, 0.08, 0.045);
    part(group, B(0.006, 0.03, 0.008), mats.dark, 0.017, 0.08, 0.045);
    part(group, B(0.03, 0.005, 0.006), mats.dark, 0, 0.096, -0.005);
    part(group, B(0.03, 0.005, 0.006), mats.dark, 0, 0.096, 0.045);
    part(group, B(0.004, 0.004, 0.004), mats.lens, 0, 0.08, 0.02);
    part(group, B(0.006, 0.035, 0.008), mats.dark, 0, 0.065, -0.25);
    muzzle.position.set(0, 0.004, -0.43);
    sight.y = 0.08; sight.z = 0.02;
  } else {
    part(group, B(0.03, 0.036, 0.2), mats.metal, 0, 0.03, -0.03); // slide
    part(group, B(0.028, 0.026, 0.16), mats.dark, 0, -0.002, -0.02); // frame
    part(group, C(0.009, 0.035), mats.dark, 0, 0.03, -0.14, Math.PI / 2); // barrel tip
    part(group, B(0.03, 0.1, 0.048), mats.poly, 0, -0.065, 0.045, 0.22); // grip
    part(group, B(0.032, 0.016, 0.052), mats.accent, 0, -0.112, 0.06, 0.22);
    part(group, B(0.01, 0.008, 0.06), mats.dark, 0, -0.04, -0.01);
    part(group, B(0.028, 0.008, 0.012), mats.dark, 0, 0.052, 0.06);
    part(group, B(0.005, 0.016, 0.008), mats.dark, -0.011, 0.055, 0.06);
    part(group, B(0.005, 0.016, 0.008), mats.dark, 0.011, 0.055, 0.06);
    part(group, B(0.005, 0.014, 0.008), mats.dark, 0, 0.055, -0.12);
    part(group, B(0.005, 0.005, 0.004), mats.lens, 0, 0.058, 0.058);
    for (let i = 0; i < 5; i++) part(group, B(0.032, 0.014, 0.006), mats.dark, 0, 0.035, 0.03 - i * 0.014);
    mag.position.set(0, -0.03, 0.045);
    slide = new THREE.Group();
    group.add(slide);
    muzzle.position.set(0, 0.03, -0.17);
    sight.y = 0.058; sight.z = 0.06;
  }
  group.add(muzzle);
  return { group, muzzle, sight, mag: id === 'pistol' ? null : mag, slide };
}

// ---------------- Third-person operator rig ----------------

export interface ActorAnim {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  alive: boolean;
  speed: number;
  adsT: number;
  crouch: boolean;
  reloading: boolean;
  sprinting: boolean;
  fireKick: number;
  airborne: boolean;
}

const HIP_PIVOT = new THREE.Vector3(0.14, 0.38, -0.17);
const ADS_PIVOT = new THREE.Vector3(0.07, 0.56, -0.13);

export class ActorView {
  readonly group = new THREE.Group();
  private torso = new THREE.Group();
  private legL = new THREE.Group();
  private legR = new THREE.Group();
  private gunPivot = new THREE.Group();
  private head = new THREE.Group();
  private label: THREE.Sprite | null = null;
  private phase = 0;
  private deathT = 0;
  private wasAlive = true;
  private kick = 0;
  private team: number;
  private reloadT = 0;
  private parts: THREE.Object3D[] = [];

  constructor(scene: THREE.Scene, team: number, weapon: WeaponId, name: string, showLabel: boolean) {
    this.team = team;
    const suitCol = team === 0 ? 0x27323b : 0x3a2f28;
    const armorCol = team === 0 ? 0x1d262d : 0x2a211c;
    const accentCol = team === 0 ? 0x6fa7bd : 0xd2623a;
    const suit = new THREE.MeshStandardMaterial({ color: suitCol, roughness: 0.86, metalness: 0.08 });
    const armor = new THREE.MeshStandardMaterial({ color: armorCol, roughness: 0.62, metalness: 0.3 });
    const accent = new THREE.MeshStandardMaterial({ color: accentCol, roughness: 0.65, metalness: 0.2 });
    const visor = new THREE.MeshStandardMaterial({
      color: 0x0c0f12, emissive: team === 0 ? 0x7fd0ea : 0xff8a3c, emissiveIntensity: team === 0 ? 1.1 : 1.8, roughness: 0.3,
    });
    const boot = new THREE.MeshStandardMaterial({ color: 0x15181b, roughness: 0.8, metalness: 0.15 });
    const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

    this.group.rotation.order = 'YXZ';

    // Legs
    for (const [leg, side] of [[this.legL, -1], [this.legR, 1]] as [THREE.Group, number][]) {
      leg.position.set(side * 0.115, 0.94, 0);
      const thigh = new THREE.Mesh(B(0.155, 0.9, 0.175), suit);
      thigh.position.set(0, -0.45, 0);
      leg.add(thigh);
      const shin = new THREE.Mesh(B(0.13, 0.3, 0.15), armor);
      shin.position.set(0, -0.28, -0.02);
      leg.add(shin);
      const foot = new THREE.Mesh(B(0.155, 0.11, 0.27), boot);
      foot.position.set(0, -0.885, -0.045);
      leg.add(foot);
      const knee = new THREE.Mesh(B(0.14, 0.12, 0.06), armor);
      knee.position.set(0, -0.48, -0.1);
      leg.add(knee);
      this.group.add(leg);
    }

    // Torso
    this.torso.position.set(0, 0.94, 0);
    const body = new THREE.Mesh(B(0.4, 0.52, 0.23), suit);
    body.position.set(0, 0.28, 0);
    this.torso.add(body);
    const vest = new THREE.Mesh(B(0.45, 0.3, 0.29), armor);
    vest.position.set(0, 0.35, 0);
    this.torso.add(vest);
    const belt = new THREE.Mesh(B(0.43, 0.08, 0.27), boot);
    belt.position.set(0, 0.06, 0);
    this.torso.add(belt);
    const stripe = new THREE.Mesh(B(0.1, 0.26, 0.3), accent);
    stripe.position.set(0, 0.36, -0.005);
    this.torso.add(stripe);
    // Shoulders (bulkier for EMBER for silhouette readability)
    const shW = team === 1 ? 0.22 : 0.17;
    const shH = team === 1 ? 0.17 : 0.13;
    for (const side of [-1, 1]) {
      const sh = new THREE.Mesh(B(shW, shH, 0.24), armor);
      sh.position.set(side * 0.3, 0.5, 0);
      this.torso.add(sh);
      if (team === 1) {
        const pad = new THREE.Mesh(B(0.1, 0.05, 0.2), accent);
        pad.position.set(side * 0.35, 0.585, 0);
        this.torso.add(pad);
      }
    }
    // Back pack / radio
    const pack = new THREE.Mesh(B(0.28, 0.32, 0.12), armor);
    pack.position.set(0, 0.34, 0.18);
    this.torso.add(pack);
    const packLed = new THREE.Mesh(B(0.05, 0.03, 0.02), visor);
    packLed.position.set(0.08, 0.46, 0.245);
    this.torso.add(packLed);

    // Head
    this.head.position.set(0, 0.68, 0);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 8), suit);
    neck.position.set(0, -0.06, 0);
    this.head.add(neck);
    if (team === 0) {
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), armor);
      helm.scale.set(0.95, 1.05, 1.08);
      helm.position.set(0, 0.05, 0);
      this.head.add(helm);
      const hood = new THREE.Mesh(B(0.3, 0.2, 0.12), suit);
      hood.position.set(0, 0.0, 0.1);
      this.head.add(hood);
      const face = new THREE.Mesh(B(0.17, 0.1, 0.08), boot);
      face.position.set(0, 0.0, -0.085);
      this.head.add(face);
      const vis = new THREE.Mesh(B(0.19, 0.04, 0.05), visor);
      vis.position.set(0, 0.035, -0.115);
      this.head.add(vis);
    } else {
      const helm = new THREE.Mesh(B(0.25, 0.24, 0.27), armor);
      helm.position.set(0, 0.06, 0);
      this.head.add(helm);
      const crest = new THREE.Mesh(B(0.06, 0.07, 0.3), accent);
      crest.position.set(0, 0.19, 0.0);
      this.head.add(crest);
      const mask = new THREE.Mesh(B(0.2, 0.12, 0.08), boot);
      mask.position.set(0, -0.03, -0.12);
      this.head.add(mask);
      const vis = new THREE.Mesh(B(0.21, 0.055, 0.05), visor);
      vis.position.set(0, 0.05, -0.13);
      this.head.add(vis);
    }
    this.torso.add(this.head);

    // Gun + arms pivot
    this.gunPivot.position.copy(HIP_PIVOT);
    this.torso.add(this.gunPivot);
    const wm = buildWeaponMesh(weapon, accentCol);
    wm.group.position.set(0, -0.02, -0.1);
    this.gunPivot.add(wm.group);
    const sleeve = suit;
    const glove = boot;
    const rArm = new THREE.Mesh(B(0.09, 0.09, 0.36), sleeve);
    rArm.position.set(0.06, -0.09, 0.18);
    rArm.rotation.x = -0.5;
    this.gunPivot.add(rArm);
    const rHand = new THREE.Mesh(B(0.08, 0.095, 0.1), glove);
    rHand.position.set(0.0, -0.075, 0.02);
    this.gunPivot.add(rHand);
    const lArm = new THREE.Mesh(B(0.085, 0.085, 0.42), sleeve);
    lArm.position.set(-0.12, -0.07, -0.26);
    lArm.rotation.set(0.28, 0.55, 0);
    this.gunPivot.add(lArm);
    const lHand = new THREE.Mesh(B(0.08, 0.075, 0.11), glove);
    lHand.position.set(-0.01, -0.05, -0.42);
    this.gunPivot.add(lHand);
    this.reloadParts = { mag: wm.mag, lArm, lHand };

    this.group.add(this.torso);

    if (showLabel) {
      const tex = labelTexture(name, team === 0 ? '#9fd4e8' : '#f08a5e');
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.95 });
      this.label = new THREE.Sprite(mat);
      this.label.position.set(0, 2.06, 0);
      this.label.scale.set(1.15, 0.29, 1);
      this.label.renderOrder = 5;
      this.group.add(this.label);
    }

    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) { m.castShadow = true; m.receiveShadow = false; }
    });
    this.parts.push(this.group);
    scene.add(this.group);
  }

  private reloadParts: { mag: THREE.Object3D | null; lArm: THREE.Mesh; lHand: THREE.Mesh };

  update(a: ActorAnim, dt: number): void {
    const g = this.group;
    g.position.set(a.x, a.y, a.z);
    g.rotation.y = a.yaw;

    if (!a.alive) {
      if (this.wasAlive) { this.wasAlive = false; this.deathT = 0; }
      this.deathT += dt;
      const fall = clamp(this.deathT / 0.42, 0, 1);
      const eased = fall * fall;
      g.rotation.x = -1.5 * eased;
      g.position.y = a.y + 0.12 * eased;
      if (this.deathT > 2.2) g.position.y -= (this.deathT - 2.2) * 0.9;
      if (this.label) this.label.visible = false;
      this.gunPivot.rotation.set(0.5 * eased, 0, 0.4 * eased);
      this.gunPivot.position.copy(HIP_PIVOT).add(new THREE.Vector3(0.05, -0.1, 0.02).multiplyScalar(eased));
      return;
    }
    if (!this.wasAlive) { this.wasAlive = true; this.deathT = 0; }
    g.rotation.x = 0;
    if (this.label) this.label.visible = true;

    // Crouch lowers torso and bends legs
    const crouchTarget = a.crouch ? 1 : 0;
    this.crouchT += (crouchTarget - this.crouchT) * Math.min(1, dt * 12);
    const c = this.crouchT;
    this.torso.position.y = 0.94 - c * 0.36;
    this.legL.rotation.x = c * 1.15;
    this.legR.rotation.x = -c * 0.35;
    this.legL.position.y = 0.94 - c * 0.14;
    this.legR.position.y = 0.94 - c * 0.14;

    const sp = clamp(a.speed / 4.6, 0, 1.7);
    if (a.airborne) {
      this.phase = Math.min(this.phase, 0.2);
      this.legL.rotation.x = 0.45 * (1 - c);
      this.legR.rotation.x = -0.3 * (1 - c);
    } else {
      this.phase += a.speed * dt * 2.35;
      const swing = Math.sin(this.phase) * 0.62 * Math.min(1, sp);
      this.legL.rotation.x = swing * (1 - c) + c * 1.15;
      this.legR.rotation.x = -swing * (1 - c) - c * 0.35;
    }
    // Slight torso bob & lean
    this.torso.rotation.x = a.sprinting ? 0.13 : 0.02 * sp;
    this.torso.position.y += Math.abs(Math.sin(this.phase)) * 0.025 * Math.min(1, sp);

    // Weapon aim
    this.kick = Math.max(0, this.kick - dt * 9);
    if (a.fireKick > this.kick) this.kick = a.fireKick;
    const ads = a.adsT;
    const target = this.tmpA.copy(HIP_PIVOT).lerp(ADS_PIVOT, ads);
    if (a.sprinting) target.set(0.17, 0.26, -0.12);
    this.gunPivot.position.lerp(target, Math.min(1, dt * 16));
    let rx = a.pitch * 0.85;
    let rz = 0;
    let ry = 0;
    if (a.sprinting) { rx += 0.35; ry = 0.55; rz = 0.25; }
    // Reload pose: dip the weapon, swap the magazine, seat it back
    this.reloadT = a.reloading ? Math.min(1, this.reloadT + dt * 1.6) : Math.max(0, this.reloadT - dt * 5);
    const rt = this.reloadT;
    if (rt > 0) {
      const dip = Math.sin(Math.min(1, rt) * Math.PI);
      rx += 0.32 * dip;
      rz += 0.5 * dip;
      target.y -= 0.07 * dip;
      if (this.reloadParts.mag) this.reloadParts.mag.position.y = -0.03 - Math.sin(clamp(rt * 1.4 - 0.2, 0, 1) * Math.PI) * 0.16;
      this.reloadParts.lArm.position.y = -0.07 - 0.12 * dip;
    } else if (this.reloadParts.mag) {
      this.reloadParts.mag.position.y = -0.03;
      this.reloadParts.lArm.position.y = -0.07;
    }
    rx -= this.kick * 0.09;
    this.gunPivot.rotation.set(rx, ry, rz);
  }

  private crouchT = 0;
  private tmpA = new THREE.Vector3();

  dispose(scene: THREE.Scene): void {
    scene.remove(this.group);
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) {
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        for (const mat of mats) mat.dispose();
      }
    });
    if (this.label) {
      const mat = this.label.material as THREE.SpriteMaterial;
      mat.map?.dispose();
      mat.dispose();
    }
  }
}
