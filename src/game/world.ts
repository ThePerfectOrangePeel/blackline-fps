// Rig 07 world: map meshes, lighting, sky, sea, rain and storm atmosphere.

import * as THREE from 'three';
import { QUALITY_CFG, type Quality } from '../config';
import { buildNav, type NavGrid } from '../sim/nav';
import { MAP_BOXES, MAP_CFG, type MapBox, type MatTag } from '../sim/mapData';
import {
  beveledBoxGeometry, buildSharedTextures, tiledBoxGeometry, type SharedTextures,
} from './assets';

const BEVEL: Partial<Record<MatTag, number>> = {
  container: 0.07, containerDark: 0.07, containerRust: 0.07,
  crate: 0.06, barrier: 0.08, catbarrier: 0.06, pump: 0.1,
  console: 0.05, rack: 0.05, table: 0.07, tank: 0.16, leg: 0.035,
};

export function buildMapMaterials(tex: SharedTextures): Record<MatTag, THREE.MeshStandardMaterial> {
  const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
  const n = (scale: number) => new THREE.Vector2(scale, scale);
  const mat = (tag: MatTag): THREE.MeshStandardMaterial => {
    switch (tag) {
      case 'wall':
        return std({ map: tex.concreteDark, color: 0x9aa2aa, roughnessMap: tex.grimeRough, roughness: 0.92, metalness: 0.05, normalMap: tex.normal, normalScale: n(0.5) });
      case 'concrete':
      case 'roof':
        return std({ map: tex.concrete, color: 0xb6bec6, roughnessMap: tex.grimeRough, roughness: 0.9, metalness: 0.05, normalMap: tex.normal, normalScale: n(0.6) });
      case 'lintel':
        return std({ map: tex.concreteDark, color: 0xb0b6bc, roughnessMap: tex.grimeRough, roughness: 0.9, metalness: 0.08, normalMap: tex.normal, normalScale: n(0.5) });
      case 'container':
        return std({ map: tex.ribs, color: 0xd4dce2, roughnessMap: tex.grimeRough, roughness: 0.68, metalness: 0.42, normalMap: tex.normal, normalScale: n(0.8) });
      case 'containerDark':
        return std({ map: tex.ribsDark, color: 0xd8dee2, roughnessMap: tex.grimeRough, roughness: 0.68, metalness: 0.42, normalMap: tex.normal, normalScale: n(0.8) });
      case 'containerRust':
        return std({ map: tex.ribsRust, color: 0xe0d6ce, roughnessMap: tex.grimeRough, roughness: 0.78, metalness: 0.3, normalMap: tex.normal, normalScale: n(0.8) });
      case 'crate':
        return std({ map: tex.crate, color: 0xd6d8ce, roughnessMap: tex.grimeRough, roughness: 0.82, metalness: 0.12, normalMap: tex.normal, normalScale: n(0.7) });
      case 'barrier':
      case 'catbarrier':
        return std({ map: tex.concreteDark, color: 0xc2c6c4, roughnessMap: tex.grimeRough, roughness: 0.86, metalness: 0.08, normalMap: tex.normal, normalScale: n(0.7) });
      case 'pump':
        return std({ map: tex.metal, color: 0xbac4cc, roughnessMap: tex.grimeRough, roughness: 0.55, metalness: 0.6, normalMap: tex.normal, normalScale: n(0.4) });
      case 'console':
      case 'rack':
        return std({ map: tex.metalDark, color: 0xb8c0c6, roughness: 0.5, metalness: 0.55, normalMap: tex.normal, normalScale: n(0.3) });
      case 'table':
        return std({ map: tex.metalDark, color: 0x9aa4ac, roughness: 0.42, metalness: 0.65, normalMap: tex.normal, normalScale: n(0.3) });
      case 'leg':
        return std({ map: tex.metalDark, color: 0x9aa2a8, roughness: 0.58, metalness: 0.65 });
      case 'deck':
        return std({ map: tex.plate, color: 0xb8c0c6, roughnessMap: tex.wetRough, roughness: 0.62, metalness: 0.5, normalMap: tex.normal, normalScale: n(0.5) });
      case 'tank':
        return std({ map: tex.tank, color: 0xc8ccc8, roughnessMap: tex.grimeRough, roughness: 0.6, metalness: 0.45, normalMap: tex.normal, normalScale: n(0.5) });
      default:
        return std({ color: 0x555c62, roughness: 0.9 });
    }
  };
  const out = {} as Record<MatTag, THREE.MeshStandardMaterial>;
  const tags: MatTag[] = [
    'wall', 'concrete', 'container', 'containerDark', 'containerRust', 'crate', 'barrier',
    'pump', 'console', 'rack', 'table', 'leg', 'deck', 'roof', 'lintel', 'catbarrier', 'tank',
  ];
  for (const t of tags) out[t] = mat(t);
  return out;
}

export class World {
  readonly scene = new THREE.Scene();
  readonly nav: NavGrid;
  readonly tex: SharedTextures;
  readonly mats: Record<MatTag, THREE.MeshStandardMaterial>;
  readonly sun: THREE.DirectionalLight;
  readonly hemi: THREE.HemisphereLight;
  readonly sky: THREE.Mesh;
  readonly rain: THREE.LineSegments;
  private rainPos: Float32Array;
  private rainCount = 0;
  private sunBase = 2.1;
  private lightningWait = 9;
  private lightningT = 0;
  private skyFlash = 0;
  private quality: Quality;
  private emissives: THREE.MeshStandardMaterial[] = [];

  constructor(quality: Quality) {
    this.quality = quality;
    this.tex = buildSharedTextures(4);
    this.mats = buildMapMaterials(this.tex);
    this.nav = buildNav(MAP_BOXES);
    const scene = this.scene;
    scene.fog = new THREE.FogExp2(0x121920, 0.0135);
    scene.background = new THREE.Color(0x0a0e12);

    // Sky dome
    const skyGeo = new THREE.SphereGeometry(380, 32, 20);
    const skyMat = new THREE.MeshBasicMaterial({ map: this.tex.sky, side: THREE.BackSide, fog: false, depthWrite: false });
    this.sky = new THREE.Mesh(skyGeo, skyMat);
    this.sky.renderOrder = -10;
    scene.add(this.sky);

    // Lights
    this.hemi = new THREE.HemisphereLight(0x6d8094, 0x10141a, 0.9);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xc4d2e2, this.sunBase);
    this.sun.position.set(-26, 36, 20);
    this.sun.target.position.set(0, 0, 0);
    this.sun.castShadow = true;
    scene.add(this.sun);
    scene.add(this.sun.target);
    this.configureShadow();

    // Sea + rig skirt
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(900, 900),
      new THREE.MeshStandardMaterial({ color: 0x0a141b, roughness: 0.24, metalness: 0.72 }),
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -3.6;
    scene.add(sea);

    const skirtMat = new THREE.MeshStandardMaterial({ map: this.tex.concreteDark, color: 0x7c858c, roughness: 0.95 });
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(MAP_CFG.sizeX + 2.4, 3.6, MAP_CFG.sizeZ + 2.4), skirtMat);
    skirt.position.set(0, -1.8, 0);
    scene.add(skirt);

    // Deck floor with wet patches
    const floorMap = this.tex.plate.clone();
    floorMap.repeat.set(MAP_CFG.sizeX / 2, MAP_CFG.sizeZ / 2);
    floorMap.needsUpdate = true;
    const floorRough = this.tex.wetRough.clone();
    floorRough.repeat.set(MAP_CFG.sizeX / 9, MAP_CFG.sizeZ / 9);
    floorRough.needsUpdate = true;
    const floorNormal = this.tex.normal.clone();
    floorNormal.repeat.set(MAP_CFG.sizeX / 2.5, MAP_CFG.sizeZ / 2.5);
    floorNormal.needsUpdate = true;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(MAP_CFG.sizeX, MAP_CFG.sizeZ),
      new THREE.MeshStandardMaterial({
        map: floorMap, roughnessMap: floorRough, roughness: 0.6, metalness: 0.5,
        normalMap: floorNormal, normalScale: new THREE.Vector2(0.45, 0.45), color: 0xb0b8c0,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.002;
    floor.receiveShadow = true;
    scene.add(floor);

    this.buildMapMeshes();
    this.buildDecorations();
    this.buildPracticals();

    // Rain
    const maxRain = QUALITY_CFG.high.rain;
    this.rainPos = new Float32Array(maxRain * 6);
    const rainGeo = new THREE.BufferGeometry();
    const initial = new Float32Array(maxRain * 6);
    for (let i = 0; i < maxRain; i++) {
      const x = (Math.random() - 0.5) * 44;
      const y = Math.random() * 16;
      const z = (Math.random() - 0.5) * 44;
      initial[i * 6] = x; initial[i * 6 + 1] = y; initial[i * 6 + 2] = z;
      initial[i * 6 + 3] = x - 0.16; initial[i * 6 + 4] = y - 0.9; initial[i * 6 + 5] = z - 0.05;
    }
    rainGeo.setAttribute('position', new THREE.BufferAttribute(initial, 3));
    this.rainPos.set(initial);
    this.rain = new THREE.LineSegments(
      rainGeo,
      new THREE.LineBasicMaterial({ color: 0x92a7ba, transparent: true, opacity: 0.26, depthWrite: false }),
    );
    this.rain.frustumCulled = false;
    scene.add(this.rain);
    this.setRainCount(QUALITY_CFG[quality].rain);
  }

  private configureShadow(): void {
    const q = QUALITY_CFG[this.quality];
    this.sun.castShadow = q.shadows;
    this.sun.shadow.mapSize.set(q.shadowMap, q.shadowMap);
    const cam = this.sun.shadow.camera;
    cam.left = -42;
    cam.right = 42;
    cam.top = 34;
    cam.bottom = -34;
    cam.near = 1;
    cam.far = 120;
    cam.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.035;
    if (this.sun.shadow.map) {
      this.sun.shadow.map.dispose();
      // force three to rebuild at the new size
      (this.sun.shadow as unknown as { map: THREE.WebGLRenderTarget | null }).map = null;
    }
  }

  applyQuality(q: Quality): void {
    this.quality = q;
    const cfg = QUALITY_CFG[q];
    this.sun.castShadow = cfg.shadows;
    this.sun.shadow.mapSize.set(cfg.shadowMap, cfg.shadowMap);
    if (this.sun.shadow.map) {
      this.sun.shadow.map.dispose();
      (this.sun.shadow as unknown as { map: THREE.WebGLRenderTarget | null }).map = null;
    }
    this.setRainCount(cfg.rain);
  }

  private setRainCount(n: number): void {
    this.rainCount = Math.min(n, this.rainPos.length / 6);
    this.rain.geometry.setDrawRange(0, this.rainCount * 2);
  }

  private buildMapMeshes(): void {
    const group = new THREE.Group();
    group.name = 'rig07';
    for (const box of MAP_BOXES) {
      const w = box.maxX - box.minX;
      const h = box.maxY - box.minY;
      const d = box.maxZ - box.minZ;
      const bevel = BEVEL[box.mat];
      const mat = this.mats[box.mat];
      let geo: THREE.BufferGeometry;
      if (bevel !== undefined) {
        geo = beveledBoxGeometry(w, h, d, bevel, box.mat === 'container' || box.mat === 'containerDark' || box.mat === 'containerRust' ? 0.28 : 0.5, box.mat === 'crate' || box.mat === 'barrier' || box.mat === 'catbarrier');
      } else {
        geo = tiledBoxGeometry(w, h, d, box.mat === 'deck' ? 0.6 : 0.36);
      }
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((box.minX + box.maxX) / 2, (box.minY + box.maxY) / 2, (box.minZ + box.maxZ) / 2);
      const isFloorLike = box.mat === 'deck' || box.mat === 'roof';
      mesh.castShadow = !isFloorLike && box.mat !== 'leg';
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    this.scene.add(group);
  }

  private addEmissiveBox(
    group: THREE.Group, w: number, h: number, d: number,
    x: number, y: number, z: number, color = 0xff8e36, intensity = 2.6,
  ): void {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x151719, emissive: color, emissiveIntensity: intensity, roughness: 0.6, metalness: 0.2,
    });
    this.emissives.push(mat);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    group.add(m);
  }

  private buildDecorations(): void {
    const g = new THREE.Group();
    g.name = 'decor';
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b2024, roughness: 0.6, metalness: 0.6 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x2a3238, roughness: 0.55, metalness: 0.65 });

    // Perimeter rail: posts + cables above the bulwark
    const postGeo = new THREE.BoxGeometry(0.09, 1.0, 0.09);
    const addPost = (x: number, z: number) => {
      const m = new THREE.Mesh(postGeo, darkMetal);
      m.position.set(x, 1.72, z);
      g.add(m);
    };
    for (let x = -34; x <= 34; x += 4) { addPost(x, 22.8); addPost(x, -22.8); }
    for (let z = -22; z <= 22; z += 4) { addPost(34.8, z); addPost(-34.8, z); }
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x3a444c, roughness: 0.5, metalness: 0.7 });
    const cableLong = new THREE.BoxGeometry(69.6, 0.035, 0.035);
    for (const z of [22.8, -22.8]) {
      for (const y of [2.0, 2.16]) {
        const c = new THREE.Mesh(cableLong, cableMat);
        c.position.set(0, y, z);
        g.add(c);
      }
    }
    const cableSide = new THREE.BoxGeometry(0.035, 0.035, 45.6);
    for (const x of [34.8, -34.8]) {
      for (const y of [2.0, 2.16]) {
        const c = new THREE.Mesh(cableSide, cableMat);
        c.position.set(x, y, 0);
        g.add(c);
      }
    }

    // Catwalk handrails (visual only, open edges let players drop off)
    const railPost = new THREE.BoxGeometry(0.06, 0.95, 0.06);
    for (const x of [12.08, 15.92]) {
      for (let z = -13.5; z <= 13.5; z += 2.25) {
        const p = new THREE.Mesh(railPost, railMat);
        p.position.set(x, 3.2 + 0.475, z);
        g.add(p);
      }
      for (const y of [3.68, 4.12]) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 27.4), railMat);
        r.position.set(x, y, 0);
        g.add(r);
      }
    }
    // Ramp stringers (visual)
    for (const ramp of [{ z0: 14, z1: 20, y0: 3.2, y1: 0 }, { z0: -20, z1: -14, y0: 0, y1: 3.2 }]) {
      const len = Math.hypot(ramp.z1 - ramp.z0, ramp.y1 - ramp.y0);
      const angle = Math.atan2(ramp.y1 - ramp.y0, ramp.z1 - ramp.z0);
      const rampGeo = new THREE.BoxGeometry(4, 0.16, len);
      const midZ = (ramp.z0 + ramp.z1) / 2;
      const midY = (ramp.y0 + ramp.y1) / 2 - 0.08;
      const slab = new THREE.Mesh(rampGeo, this.mats.deck);
      slab.position.set(14, midY, midZ);
      slab.rotation.x = -angle;
      slab.castShadow = true;
      slab.receiveShadow = true;
      g.add(slab);
      for (const x of [12.06, 15.94]) {
        const side = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, len), railMat);
        side.position.set(x, midY + 0.12, midZ);
        side.rotation.x = -angle;
        g.add(side);
        // ramp handrail
        const hr = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, len), railMat);
        hr.position.set(x, midY + 1.0, midZ);
        hr.rotation.x = -angle;
        g.add(hr);
      }
    }

    // Crane silhouette (outside the playable deck, south-west)
    const craneMat = new THREE.MeshStandardMaterial({ color: 0x232a30, roughness: 0.7, metalness: 0.5 });
    const mast = new THREE.Mesh(new THREE.BoxGeometry(1.4, 17, 1.4), craneMat);
    mast.position.set(-38.6, 4.5, 17);
    g.add(mast);
    const jib = new THREE.Mesh(new THREE.BoxGeometry(26, 0.9, 0.9), craneMat);
    jib.position.set(-27.5, 12.6, 17);
    g.add(jib);
    const jibTie = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 9), craneMat);
    jibTie.position.set(-34, 15.6, 17);
    jibTie.rotation.z = 0.62;
    g.add(jibTie);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 2.2), craneMat);
    cab.position.set(-36.8, 10.6, 17);
    g.add(cab);
    this.addEmissiveBox(g, 0.35, 0.35, 0.35, -38.6, 13.2, 17, 0xff5a28, 3.2);
    this.addEmissiveBox(g, 0.3, 0.3, 0.3, -15.4, 12.0, 17, 0xff5a28, 3.0);

    // Antenna mast north-east
    const ant = new THREE.Mesh(new THREE.BoxGeometry(0.5, 12, 0.5), craneMat);
    ant.position.set(38.4, 2.0, -19);
    g.add(ant);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.25, 12), craneMat);
    dish.rotation.x = Math.PI / 2.3;
    dish.position.set(38.0, 7.4, -19);
    g.add(dish);
    this.addEmissiveBox(g, 0.28, 0.28, 0.28, 38.4, 8.2, -19, 0xff5a28, 3.2);

    // Corner floodlight masts (outside playable bounds)
    for (const [x, z] of [[-38, -25], [38, 24], [-38, 24], [38, -25]]) {
      const pole = new THREE.Mesh(new THREE.BoxGeometry(0.35, 9, 0.35), craneMat);
      pole.position.set(x, 1.0, z);
      g.add(pole);
      const head = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.35, 0.8), darkMetal);
      head.position.set(x, 5.6, z);
      head.lookAt(0, 0, 0);
      g.add(head);
      this.addEmissiveBox(g, 1.1, 0.12, 0.5, x, 5.38, z, 0xfff0d0, 3.0);
    }

    // Interior accents: amber strips on consoles and racks, holo-table edge
    for (const [x, y, z, w, h, d] of [
      [-5.0, 1.92, -3.8, 0.07, 0.05, 1.0], [5.0, 1.92, -3.4, 0.07, 0.05, 1.2],
      [-5.0, 1.13, 3.4, 0.07, 0.04, 1.3], [5.0, 1.13, 2.5, 0.07, 0.04, 1.4],
      [0, 0.97, 0.55, 1.6, 0.03, 0.05], [0, 0.97, -0.55, 1.6, 0.03, 0.05],
      [0.9, 0.97, 0, 0.05, 0.03, 1.0], [-0.9, 0.97, 0, 0.05, 0.03, 1.0],
      [0, 2.42, 4.85, 2.6, 0.06, 0.05], [0, 2.42, -4.85, 2.6, 0.06, 0.05],
    ] as [number, number, number, number, number, number][]) {
      this.addEmissiveBox(g, w, h, d, x, y, z, 0xff8e36, 2.2);
    }
    // Catwalk end beacons
    this.addEmissiveBox(g, 0.12, 0.12, 0.12, 12.1, 4.2, 13.9, 0xff6a2a, 3);
    this.addEmissiveBox(g, 0.12, 0.12, 0.12, 15.9, 4.2, 13.9, 0xff6a2a, 3);
    this.addEmissiveBox(g, 0.12, 0.12, 0.12, 12.1, 4.2, -13.9, 0xff6a2a, 3);
    this.addEmissiveBox(g, 0.12, 0.12, 0.12, 15.9, 4.2, -13.9, 0xff6a2a, 3);

    // Roof antenna + pipes on the control module
    const pipeMat = new THREE.MeshStandardMaterial({ color: 0x353f46, roughness: 0.45, metalness: 0.7 });
    for (const z of [-0.3, 0.3]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 10.4, 6), pipeMat);
      pipe.rotation.z = Math.PI / 2;
      pipe.rotation.y = 0;
      pipe.position.set(0, 3.62, 2.2 + z);
      g.add(pipe);
    }
    const vent = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 1.0), darkMetal);
    vent.position.set(-3.4, 3.75, -2.6);
    g.add(vent);
    const vent2 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 1.0), darkMetal);
    vent2.position.set(3.2, 3.65, 2.4);
    g.add(vent2);

    // Support cables from pipes to pump stations (visual rhythm)
    const cabGeo = new THREE.CylinderGeometry(0.03, 0.03, 1, 4);
    const addCable = (a: THREE.Vector3, b: THREE.Vector3) => {
      const m = new THREE.Mesh(cabGeo, darkMetal);
      const len = a.distanceTo(b);
      m.scale.y = len;
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      g.add(m);
    };
    addCable(new THREE.Vector3(6.2, 3.2, -4.6), new THREE.Vector3(12, 3.2, -5));
    addCable(new THREE.Vector3(6.2, 3.2, 4.6), new THREE.Vector3(12, 3.2, 5));
    addCable(new THREE.Vector3(-6.2, 3.3, -4.4), new THREE.Vector3(-19, 2.6, -5.2));
    addCable(new THREE.Vector3(-6.2, 3.3, 4.4), new THREE.Vector3(-19, 2.6, 5.2));

    // Pump station pipes
    for (const [x, y, z, len] of [[22, 1.6, -8.2, 6], [24, 1.2, 11.2, 7], [28.2, 1.8, -10, 4]] as [number, number, number, number][]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, len, 6), pipeMat);
      p.rotation.z = Math.PI / 2;
      p.position.set(x, y, z);
      g.add(p);
    }

    this.scene.add(g);
  }

  private buildPracticals(): void {
    const interior = new THREE.PointLight(0xff9440, 7, 13, 2);
    interior.position.set(0, 2.55, 0);
    this.scene.add(interior);
    const cat = new THREE.PointLight(0xff7a36, 4, 9, 2);
    cat.position.set(14, 4.6, 6.8);
    this.scene.add(cat);
  }

  update(dt: number, camPos: THREE.Vector3): void {
    // Rain follows the camera and wraps
    const arr = this.rainPos;
    const attr = this.rain.geometry.getAttribute('position') as THREE.BufferAttribute;
    const fall = 21 * dt;
    const drift = 1.4 * dt;
    for (let i = 0; i < this.rainCount; i++) {
      const k = i * 6;
      let x = arr[k] - drift;
      let y = arr[k + 1] - fall;
      let z = arr[k + 2];
      if (y < 0.1) y += 17;
      if (x < camPos.x - 22) x += 44; else if (x > camPos.x + 22) x -= 44;
      if (z < camPos.z - 22) z += 44; else if (z > camPos.z + 22) z -= 44;
      arr[k] = x; arr[k + 1] = y; arr[k + 2] = z;
      arr[k + 3] = x - 0.16; arr[k + 4] = y - 0.92; arr[k + 5] = z - 0.05;
    }
    attr.needsUpdate = true;

    // Distant lightning
    this.lightningWait -= dt;
    if (this.lightningWait <= 0) {
      this.lightningWait = 9 + Math.random() * 12;
      this.lightningT = 0.42;
      this.skyFlash = 1;
    }
    let flash = 0;
    if (this.lightningT > 0) {
      this.lightningT -= dt;
      const t = Math.max(0, this.lightningT);
      flash = Math.max(0, Math.sin(t * 58) * 0.6 + 0.4) * (t / 0.42);
      this.skyFlash = flash;
    }
    this.sun.intensity = this.sunBase + flash * 2.4;
    this.hemi.intensity = 0.9 + flash * 0.8;
    const skyMat = this.sky.material as THREE.MeshBasicMaterial;
    skyMat.color.setScalar(1 + this.skyFlash * 0.9);
  }
}
