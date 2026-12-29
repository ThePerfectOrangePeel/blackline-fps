// First-person viewmodel: procedural arms + weapon with bob, sway, sprint, ADS, reload and recoil.

import * as THREE from 'three';
import { clamp, damp, smoothstep } from '../util';
import type { WeaponId } from '../sim/weapons';
import { WEAPONS } from '../sim/weapons';
import { buildWeaponMesh, type WeaponMesh } from './actors';

interface Holder {
  group: THREE.Group;
  weapon: WeaponMesh;
  lArm: THREE.Mesh;
  lHand: THREE.Mesh;
  rArm: THREE.Mesh;
  rHand: THREE.Mesh;
  hip: THREE.Vector3;
  ads: THREE.Vector3;
  sightZ: number;
  supportY: number;
}

export interface ViewModelInput {
  adsT: number;
  sprinting: boolean;
  reloading: boolean;
  reloadFrac: number; // 0..1 or -1
  speed: number;
  grounded: boolean;
  lookDX: number;
  lookDY: number;
  landDip: number;
  alive: boolean;
  switchT: number; // 1 at start of swap, -> 0
  visible: boolean;
}

export class ViewModel {
  readonly root = new THREE.Group();
  private holders = new Map<WeaponId, Holder>();
  private current: WeaponId = 'ar';
  private swayX = 0;
  private swayY = 0;
  private bobT = 0;
  private kickBack = 0;
  private kickRot = 0;
  private kickSide = 0;
  private sprintT = 0;
  private tmp = new THREE.Vector3();
  private muzzleWorldPos = new THREE.Vector3();

  constructor(private camera: THREE.Camera) {
    this.root.name = 'viewmodel';
    camera.add(this.root);
    this.root.add(new THREE.PointLight(0xbdd0e2, 0.5, 2.6, 2).translateY(0.15));
  }

  private buildHolder(id: WeaponId, accent: number): Holder {
    const group = new THREE.Group();
    const weapon = buildWeaponMesh(id, accent);
    group.add(weapon.group);
    const sleeve = new THREE.MeshStandardMaterial({ color: 0x2e3843, roughness: 0.92, metalness: 0.04 });
    const glove = new THREE.MeshStandardMaterial({ color: 0x191e23, roughness: 0.8, metalness: 0.1 });
    const band = new THREE.MeshStandardMaterial({ color: 0x3c5765, roughness: 0.78, metalness: 0.15 });
    const B = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
    const gripZ = id === 'pistol' ? 0.045 : 0.055;
    const supportZ = id === 'ar' ? -0.33 : id === 'smg' ? -0.21 : 0.02;
    const supportY = id === 'pistol' ? -0.02 : 0.0;
    const armY = id === 'pistol' ? -0.125 : -0.115;

    // Right arm: a short forearm coming in from the lower-right corner to the grip.
    // Kept short so it never crosses the camera near plane.
    const rArm = new THREE.Mesh(B(0.075, 0.075, 0.22), sleeve);
    rArm.position.set(0.118, -0.152, 0.085);
    rArm.rotation.set(-0.5, 0.14, 0.28);
    group.add(rArm);
    const rCuff = new THREE.Mesh(B(0.083, 0.083, 0.045), band);
    rCuff.position.set(0.064, -0.101, 0.042);
    rCuff.rotation.set(-0.5, 0.14, 0.28);
    group.add(rCuff);
    const rHand = new THREE.Mesh(B(0.076, 0.086, 0.098), glove);
    rHand.position.set(0.004, -0.06, gripZ + 0.006);
    rHand.rotation.x = 0.2;
    group.add(rHand);

    // Left arm: support hand tucked under the handguard (or supporting the pistol grip).
    const lArm = new THREE.Mesh(B(0.062, 0.062, 0.3), sleeve);
    lArm.position.set(-0.08, armY, supportZ + 0.22);
    lArm.rotation.set(0.42, 0.46, -0.26);
    group.add(lArm);
    const lCuff = new THREE.Mesh(B(0.068, 0.068, 0.04), band);
    lCuff.position.set(-0.045, armY + 0.027, supportZ + 0.105);
    lCuff.rotation.set(0.42, 0.46, -0.26);
    group.add(lCuff);
    const lHand = new THREE.Mesh(B(0.072, 0.064, 0.092), glove);
    lHand.position.set(id === 'pistol' ? -0.018 : -0.004, supportY - 0.055, supportZ);
    lHand.rotation.set(0.34, 0.3, -0.32);
    group.add(lHand);

    group.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.frustumCulled = false; } });

    const hip = id === 'pistol' ? new THREE.Vector3(0.165, -0.185, -0.4) : new THREE.Vector3(0.185, -0.2, -0.45);
    const ads = new THREE.Vector3(-weapon.sight.x, -weapon.sight.y, -0.21 - weapon.sight.z);
    return { group, weapon, lArm, lHand, rArm, rHand, hip, ads, sightZ: weapon.sight.z, supportY };
  }

  setWeapon(id: WeaponId, accent = 0x6fa7bd): void {
    this.current = id;
    let h = this.holders.get(id);
    if (!h) {
      h = this.buildHolder(id, accent);
      this.holders.set(id, h);
      this.root.add(h.group);
    }
    for (const [key, holder] of this.holders) holder.group.visible = key === id;
  }

  get weaponId(): WeaponId {
    return this.current;
  }

  fire(kickBack: number, kickRot: number, kickSide: number): void {
    this.kickBack = Math.min(0.09, this.kickBack + kickBack);
    this.kickRot = Math.min(0.16, this.kickRot + kickRot);
    this.kickSide = clamp(this.kickSide + kickSide, -0.06, 0.06);
  }

  getMuzzleWorld(): THREE.Vector3 {
    const h = this.holders.get(this.current);
    if (!h) return this.muzzleWorldPos.set(0, 0, 0);
    this.root.updateWorldMatrix(true, true);
    h.weapon.muzzle.getWorldPosition(this.muzzleWorldPos);
    return this.muzzleWorldPos;
  }

  reset(): void {
    this.swayX = 0; this.swayY = 0; this.bobT = 0;
    this.kickBack = 0; this.kickRot = 0; this.kickSide = 0; this.sprintT = 0;
  }

  update(dt: number, s: ViewModelInput): void {
    const h = this.holders.get(this.current);
    if (!h) return;
    this.root.visible = s.visible && s.alive;
    if (!s.visible || !s.alive) return;

    // Look sway (spring toward -look delta, relaxes to zero)
    const tx = clamp(-s.lookDX * 1.6, -0.035, 0.035);
    const ty = clamp(s.lookDY * 1.6, -0.03, 0.03);
    this.swayX = damp(this.swayX, 0, 14, dt) + tx * 0.5;
    this.swayY = damp(this.swayY, 0, 14, dt) + ty * 0.5;

    this.sprintT = damp(this.sprintT, s.sprinting ? 1 : 0, 11, dt);
    this.kickBack = damp(this.kickBack, 0, 15, dt);
    this.kickRot = damp(this.kickRot, 0, 13, dt);
    this.kickSide = damp(this.kickSide, 0, 13, dt);

    const ads = smoothstep(0, 1, s.adsT);
    const pos = this.tmp.copy(h.hip).lerp(h.ads, ads);

    // Sprint pose
    if (this.sprintT > 0.001) {
      const sp = this.sprintT * (1 - ads * 0.7);
      pos.x += 0.05 * sp;
      pos.y -= 0.1 * sp;
      pos.z += 0.04 * sp;
    }

    // Walking bob
    const speedN = clamp(s.speed / 5.6, 0, 1.25);
    if (s.grounded) this.bobT += dt * (5.2 + speedN * 4.2) * Math.min(1, speedN * 3);
    const bobAmp = speedN * (s.grounded ? 1 : 0.25) * (1 - ads * 0.82);
    pos.x += Math.sin(this.bobT) * 0.0125 * bobAmp;
    pos.y += -Math.abs(Math.cos(this.bobT)) * 0.0125 * bobAmp + Math.sin(this.bobT * 0.5) * 0.004 * bobAmp;

    // Idle breathing
    pos.y += Math.sin(performance.now() * 0.0011) * 0.0022 * (1 - ads * 0.6);

    // Landing dip / switch
    pos.y -= s.landDip * 0.09 + s.switchT * 0.22;
    pos.z += this.kickBack;
    pos.x += this.swayX * (1 - ads * 0.75);

    let rx = 0.015 + this.swayY * (1 - ads * 0.7) + this.kickRot + s.switchT * 0.7;
    let ry = 0.045 * (1 - ads) + this.swayX * 0.6 + (this.sprintT * 0.55) * (1 - ads);
    let rz = 0.02 * (1 - ads) + this.kickSide + this.sprintT * 0.2 * (1 - ads);
    rx += this.sprintT * 0.26 * (1 - ads);

    // Reload choreography: dip, magazine out/in, seat, settle
    const mag = h.weapon.mag;
    let magDrop = 0;
    let handDown = 0;
    if (s.reloading && s.reloadFrac >= 0) {
      const t = clamp(s.reloadFrac, 0, 1);
      const dip = Math.sin(Math.min(1, t * 1.15) * Math.PI);
      rx += 0.3 * dip;
      rz += 0.62 * dip;
      ry += 0.22 * dip;
      pos.y -= 0.075 * dip;
      pos.x -= 0.03 * dip;
      magDrop = Math.sin(clamp((t - 0.16) / 0.5, 0, 1) * Math.PI);
      handDown = Math.sin(clamp((t - 0.12) / 0.58, 0, 1) * Math.PI);
      if (t > 0.72) {
        const rack = Math.sin(clamp((t - 0.72) / 0.2, 0, 1) * Math.PI);
        rz -= 0.12 * rack;
        rx += 0.08 * rack;
        pos.z += 0.03 * rack;
      }
    }
    if (mag) mag.position.y = (this.current === 'ar' ? -0.03 : -0.028) - magDrop * 0.2;
    const armY = this.current === 'pistol' ? -0.125 : -0.115;
    h.lArm.position.y = armY - handDown * 0.22;
    h.lHand.position.y = (-0.055 + h.supportY) - handDown * 0.24;
    h.lArm.position.z = (this.current === 'ar' ? -0.11 : this.current === 'smg' ? 0.01 : 0.24) - handDown * 0.08;
    h.lHand.position.z = (this.current === 'ar' ? -0.33 : this.current === 'smg' ? -0.21 : 0.02) - handDown * 0.1;

    h.group.position.copy(pos);
    h.group.rotation.set(rx, ry, rz, 'YXZ');
    // While swapped out, keep the model hidden under the screen edge
    h.group.visible = s.visible && s.alive;
  }

  dispose(): void {
    this.camera.remove(this.root);
    for (const h of this.holders.values()) {
      h.group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        if (m.material) {
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          for (const mat of mats) mat.dispose();
        }
      });
    }
    this.holders.clear();
  }
}

export function weaponDisplayName(id: WeaponId): string {
  return WEAPONS[id].name;
}
