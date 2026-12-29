// Pooled combat effects: particles, tracers, decals, shells, muzzle flashes, explosions.

import * as THREE from 'three';
import { groundHeightAt } from '../sim/collision';
import { MAP_AABBS, RAMPS } from '../sim/mapData';
import type { SharedTextures } from './assets';

class ParticlePool {
  readonly points: THREE.Points;
  private pos: Float32Array;
  private col: Float32Array;
  private vel: Float32Array;
  private life: Float32Array;
  private maxLife: Float32Array;
  private base: Float32Array;
  private grav: Float32Array;
  private drag: Float32Array;
  private cursor = 0;
  private readonly n: number;

  constructor(scene: THREE.Scene, count: number, size: number, map: THREE.Texture | null, additive: boolean, opacity: number) {
    this.n = count;
    this.pos = new Float32Array(count * 3).fill(-999);
    this.col = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    this.maxLife = new Float32Array(count).fill(1);
    this.base = new Float32Array(count * 3);
    this.grav = new Float32Array(count);
    this.drag = new Float32Array(count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const mat = new THREE.PointsMaterial({
      size,
      map: map ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  spawn(
    x: number, y: number, z: number, vx: number, vy: number, vz: number,
    r: number, g: number, b: number, life: number, gravity = 9, drag = 0.8,
  ): void {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.n;
    const k = i * 3;
    this.pos[k] = x; this.pos[k + 1] = y; this.pos[k + 2] = z;
    this.vel[k] = vx; this.vel[k + 1] = vy; this.vel[k + 2] = vz;
    this.base[k] = r; this.base[k + 1] = g; this.base[k + 2] = b;
    this.col[k] = r; this.col[k + 1] = g; this.col[k + 2] = b;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.grav[i] = gravity;
    this.drag[i] = drag;
  }

  update(dt: number): void {
    let any = false;
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) continue;
      any = true;
      this.life[i] -= dt;
      const k = i * 3;
      if (this.life[i] <= 0) {
        this.pos[k + 1] = -999;
        this.col[k] = 0; this.col[k + 1] = 0; this.col[k + 2] = 0;
        continue;
      }
      const drag = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[k] *= drag;
      this.vel[k + 1] = this.vel[k + 1] * drag - this.grav[i] * dt;
      this.vel[k + 2] *= drag;
      this.pos[k] += this.vel[k] * dt;
      this.pos[k + 1] += this.vel[k + 1] * dt;
      this.pos[k + 2] += this.vel[k + 2] * dt;
      if (this.pos[k + 1] < 0.02) { this.pos[k + 1] = 0.02; this.vel[k + 1] *= -0.3; }
      const f = Math.min(1, (this.life[i] / this.maxLife[i]) * 1.8);
      this.col[k] = this.base[k] * f;
      this.col[k + 1] = this.base[k + 1] * f;
      this.col[k + 2] = this.base[k + 2] * f;
    }
    if (any) {
      (this.points.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (this.points.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    }
  }

  reset(): void {
    this.life.fill(0);
    for (let i = 0; i < this.n; i++) {
      this.pos[i * 3] = 0; this.pos[i * 3 + 1] = -999; this.pos[i * 3 + 2] = 0;
      this.col[i * 3] = 0; this.col[i * 3 + 1] = 0; this.col[i * 3 + 2] = 0;
    }
    (this.points.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.points.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose(): void {
    this.points.geometry.dispose();
    (this.points.material as THREE.Material).dispose();
  }
}

interface Tracer {
  mesh: THREE.Mesh;
  life: number;
}

interface Shell {
  mesh: THREE.Mesh;
  active: boolean;
  life: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  bounces: number;
}

interface FlashSprite {
  sprite: THREE.Sprite;
  life: number;
}

interface Ring {
  mesh: THREE.Mesh;
  life: number;
  max: number;
  radius: number;
}

const UP = new THREE.Vector3(0, 1, 0);

export class Effects {
  private sparks: ParticlePool;
  private dust: ParticlePool;
  private tracers: Tracer[] = [];
  private decals: THREE.Mesh[] = [];
  private decalCursor = 0;
  private shells: Shell[] = [];
  private flashes: FlashSprite[] = [];
  private flashCursor = 0;
  private rings: Ring[] = [];
  private flashLight: THREE.PointLight;
  private flashLightT = 0;
  private flashLightPower = 0;
  private low: boolean;

  constructor(private scene: THREE.Scene, tex: SharedTextures, quality: 'low' | 'medium' | 'high') {
    this.low = quality === 'low';
    this.sparks = new ParticlePool(scene, 560, 0.06, tex.glow, true, 1);
    this.dust = new ParticlePool(scene, 160, 0.55, tex.glow, true, 0.5);

    const tracerGeo = new THREE.CylinderGeometry(0.011, 0.011, 1, 5, 1, true);
    for (let i = 0; i < 24; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
      const mesh = new THREE.Mesh(tracerGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.tracers.push({ mesh, life: 0 });
    }

    const decalGeo = new THREE.PlaneGeometry(0.16, 0.16);
    const decalMat = new THREE.MeshBasicMaterial({
      map: tex.decal, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    });
    for (let i = 0; i < 44; i++) {
      const d = new THREE.Mesh(decalGeo, decalMat);
      d.visible = false;
      scene.add(d);
      this.decals.push(d);
    }

    const shellGeo = new THREE.BoxGeometry(0.02, 0.02, 0.055);
    const shellMat = new THREE.MeshStandardMaterial({ color: 0xb08c40, metalness: 0.85, roughness: 0.35 });
    for (let i = 0; i < 20; i++) {
      const mesh = new THREE.Mesh(shellGeo, shellMat);
      mesh.visible = false;
      scene.add(mesh);
      this.shells.push({ mesh, active: false, life: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, bounces: 0 });
    }

    for (let i = 0; i < 6; i++) {
      const mat = new THREE.SpriteMaterial({ map: tex.glow, color: 0xffd9a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      scene.add(sprite);
      this.flashes.push({ sprite, life: 0 });
    }

    const ringGeo = new THREE.RingGeometry(0.6, 0.9, 28);
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffc890, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      scene.add(mesh);
      this.rings.push({ mesh, life: 0, max: 0.4, radius: 6 });
    }

    this.flashLight = new THREE.PointLight(0xffc27a, 0, 11, 2);
    scene.add(this.flashLight);
  }

  setLow(low: boolean): void {
    this.low = low;
  }

  sparksBurst(x: number, y: number, z: number, nx: number, ny: number, nz: number, count: number, hot = true, speed = 4.2): void {
    for (let i = 0; i < count; i++) {
      const sp = speed * (0.35 + Math.random());
      const vx = nx * sp + (Math.random() - 0.5) * speed * 1.4;
      const vy = ny * sp + (Math.random() - 0.3) * speed * 1.2;
      const vz = nz * sp + (Math.random() - 0.5) * speed * 1.4;
      if (hot) this.sparks.spawn(x, y, z, vx, vy, vz, 1.6, 1.15, 0.55, 0.2 + Math.random() * 0.28, 11, 1.6);
      else this.dust.spawn(x, y, z, vx * 0.3, vy * 0.25 + 0.3, vz * 0.3, 0.32, 0.34, 0.38, 0.45 + Math.random() * 0.4, -0.2, 2.2);
    }
  }

  impact(x: number, y: number, z: number, nx: number, ny: number, nz: number, kind: 'world' | 'metal' | 'flesh' = 'world'): void {
    if (kind === 'flesh') {
      this.sparksBurst(x, y, z, nx, ny, nz, 5, true, 2.6);
      this.dust.spawn(x, y, z, nx * 0.5, 0.4, nz * 0.5, 0.35, 0.12, 0.1, 0.22, 2, 1.5);
      return;
    }
    this.sparksBurst(x, y, z, nx, ny, nz, kind === 'metal' ? 7 : 4, kind === 'metal', kind === 'metal' ? 5 : 3.2);
    this.dust.spawn(x + nx * 0.05, y + ny * 0.05, z + nz * 0.05, nx * 0.6 + (Math.random() - 0.5) * 0.5, 0.5, nz * 0.6 + (Math.random() - 0.5) * 0.5, 0.3, 0.32, 0.35, 0.4 + Math.random() * 0.25, -0.1, 2.4);
    if (kind !== 'flesh') this.decal(x, y, z, nx, ny, nz);
  }

  decal(x: number, y: number, z: number, nx: number, ny: number, nz: number): void {
    const d = this.decals[this.decalCursor];
    this.decalCursor = (this.decalCursor + 1) % this.decals.length;
    d.position.set(x + nx * 0.012, y + ny * 0.012, z + nz * 0.012);
    d.lookAt(x + nx, y + ny, z + nz);
    d.rotation.z = Math.random() * Math.PI * 2;
    d.visible = true;
  }

  tracer(ox: number, oy: number, oz: number, tx: number, ty: number, tz: number, color = 0xffd28a): void {
    let dx = tx - ox;
    let dy = ty - oy;
    let dz = tz - oz;
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (len < 0.4) return;
    dx /= len; dy /= len; dz /= len;
    // Find a dead tracer
    let slot = this.tracers[0];
    for (const t of this.tracers) { if (t.life <= 0) { slot = t; break; } }
    slot.life = 0.065;
    const m = slot.mesh;
    m.visible = true;
    const start = Math.min(len, 3.5);
    const segLen = Math.min(len - start, 26);
    m.position.set(ox + dx * (start + segLen / 2), oy + dy * (start + segLen / 2), oz + dz * (start + segLen / 2));
    m.quaternion.setFromUnitVectors(UP, new THREE.Vector3(dx, dy, dz));
    m.scale.set(1, Math.max(0.1, segLen), 1);
    const mat = m.material as THREE.MeshBasicMaterial;
    mat.color.setHex(color);
    mat.opacity = 0.9;
  }

  muzzleFlash(x: number, y: number, z: number, scale = 0.42): void {
    const f = this.flashes[this.flashCursor];
    this.flashCursor = (this.flashCursor + 1) % this.flashes.length;
    f.life = 0.05;
    f.sprite.visible = true;
    f.sprite.position.set(x, y, z);
    f.sprite.scale.setScalar(scale * (0.8 + Math.random() * 0.5));
    (f.sprite.material as THREE.SpriteMaterial).rotation = Math.random() * Math.PI * 2;
    this.flashLight.position.set(x, y, z);
    this.flashLightPower = this.low ? 0 : 10;
    this.flashLightT = 0.055;
  }

  shell(x: number, y: number, z: number, rx: number, ry: number, rz: number): void {
    let s = this.shells[0];
    for (const c of this.shells) { if (!c.active) { s = c; break; } }
    s.active = true;
    s.life = 1.3;
    s.bounces = 0;
    s.mesh.visible = true;
    s.mesh.position.set(x, y, z);
    s.mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    s.vx = rx * 2.1 + (Math.random() - 0.5) * 0.6;
    s.vy = 1.7 + Math.random() * 0.7;
    s.vz = rz * 2.1 + (Math.random() - 0.5) * 0.6;
    s.rx = 12 + Math.random() * 8;
    s.ry = 8 + Math.random() * 8;
    s.rz = 6 + Math.random() * 6;
    void ry;
  }

  explosion(x: number, y: number, z: number, radius: number): void {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 7;
      this.sparks.spawn(x, y + 0.2, z, Math.cos(a) * sp, 1 + Math.random() * 5, Math.sin(a) * sp, 1.8, 1.05, 0.45, 0.3 + Math.random() * 0.5, 10, 1.4);
    }
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1 + Math.random() * 3;
      this.dust.spawn(x, y + 0.3, z, Math.cos(a) * sp, 0.8 + Math.random() * 2, Math.sin(a) * sp, 0.45, 0.42, 0.38, 0.7 + Math.random() * 0.6, -0.4, 1.8);
    }
    let ring = this.rings[0];
    for (const r of this.rings) { if (r.life <= 0) { ring = r; break; } }
    ring.life = 0.42;
    ring.max = 0.42;
    ring.radius = radius;
    ring.mesh.visible = true;
    ring.mesh.position.set(x, Math.max(0.08, y - 0.8), z);
    ring.mesh.scale.setScalar(0.4);
    this.flashLight.position.set(x, y + 0.6, z);
    this.flashLightPower = this.low ? 0 : 42;
    this.flashLightT = 0.24;
  }

  flashBurst(x: number, y: number, z: number): void {
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 3 + Math.random() * 6;
      this.sparks.spawn(x, y, z, Math.cos(a) * sp, (Math.random() - 0.2) * 4, Math.sin(a) * sp, 2.2, 2.2, 2.4, 0.22 + Math.random() * 0.2, 2, 2.2);
    }
    this.flashLight.position.set(x, y, z);
    this.flashLightPower = this.low ? 0 : 60;
    this.flashLightT = 0.18;
  }

  update(dt: number): void {
    this.sparks.update(dt);
    this.dust.update(dt);
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.life -= dt;
      const mat = t.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, t.life / 0.065) * 0.9;
      if (t.life <= 0) t.mesh.visible = false;
    }
    for (const f of this.flashes) {
      if (f.life <= 0) continue;
      f.life -= dt;
      if (f.life <= 0) f.sprite.visible = false;
    }
    for (const s of this.shells) {
      if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) { s.active = false; s.mesh.visible = false; continue; }
      s.vy -= 14 * dt;
      const nx = s.mesh.position.x + s.vx * dt;
      const ny = s.mesh.position.y + s.vy * dt;
      const nz = s.mesh.position.z + s.vz * dt;
      const g = groundHeightAt(nx, nz, ny, MAP_AABBS, RAMPS, 0.2) + 0.012;
      if (ny <= g && s.vy < 0) {
        s.mesh.position.set(nx, g, nz);
        s.vy = -s.vy * 0.32;
        s.vx *= 0.6; s.vz *= 0.6;
        s.bounces++;
        if (s.bounces > 2) { s.vy = 0; s.vx = 0; s.vz = 0; s.rx = 0; s.ry = 0; s.rz = 0; }
      } else {
        s.mesh.position.set(nx, ny, nz);
      }
      if (s.life < 0.9 && s.bounces > 0) {
        s.mesh.rotation.x += s.rx * dt;
        s.mesh.rotation.y += s.ry * dt;
        s.mesh.rotation.z += s.rz * dt;
      }
    }
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= dt;
      const t = 1 - r.life / r.max;
      r.mesh.scale.setScalar(0.4 + t * r.radius * 1.1);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.6 * (1 - t));
      if (r.life <= 0) r.mesh.visible = false;
    }
    if (this.flashLightT > 0) {
      this.flashLightT -= dt;
      this.flashLight.intensity = this.flashLightT > 0 ? this.flashLightPower * Math.min(1, this.flashLightT / 0.05) : 0;
    } else if (this.flashLight.intensity !== 0) {
      this.flashLight.intensity = 0;
    }
  }

  reset(): void {
    this.sparks.reset();
    this.dust.reset();
    for (const t of this.tracers) { t.life = 0; t.mesh.visible = false; }
    for (const d of this.decals) d.visible = false;
    for (const s of this.shells) { s.active = false; s.mesh.visible = false; }
    for (const f of this.flashes) { f.life = 0; f.sprite.visible = false; }
    for (const r of this.rings) { r.life = 0; r.mesh.visible = false; }
    this.flashLight.intensity = 0;
    this.flashLightT = 0;
  }

  dispose(): void {
    this.sparks.dispose();
    this.dust.dispose();
    for (const t of this.tracers) { (t.mesh.material as THREE.Material).dispose(); }
    this.scene.remove(this.flashLight);
  }
}
