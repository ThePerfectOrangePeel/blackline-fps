// Procedural textures + beveled geometry helpers. Zero remote assets: everything is generated at boot.

import * as THREE from 'three';
import { Rng } from '../util';

export type Ctx2D = CanvasRenderingContext2D;

export function makeCanvas(w: number, h: number): { c: HTMLCanvasElement; g: Ctx2D } {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d') as Ctx2D;
  return { c, g };
}

function toTex(c: HTMLCanvasElement, opts: { srgb?: boolean; repeat?: boolean; aniso?: number } = {}): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = opts.repeat === false ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.wrapT = opts.repeat === false ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.colorSpace = opts.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = opts.aniso ?? 4;
  t.needsUpdate = true;
  return t;
}

function addNoise(g: Ctx2D, w: number, h: number, rng: Rng, amount: number, alpha = 0.14): void {
  const img = g.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rng.next() - 0.5) * amount;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    if (alpha < 0.14) d[i + 3] = Math.max(0, Math.min(255, d[i + 3] + n));
  }
  g.putImageData(img, 0, 0);
}

function speckle(g: Ctx2D, w: number, h: number, rng: Rng, count: number, colors: string[], maxR = 2.5): void {
  for (let i = 0; i < count; i++) {
    g.fillStyle = rng.pick(colors);
    const r = rng.range(0.4, maxR);
    g.beginPath();
    g.arc(rng.range(0, w), rng.range(0, h), r, 0, Math.PI * 2);
    g.fill();
  }
}

function streaks(g: Ctx2D, w: number, h: number, rng: Rng, count: number, color: string, alpha: number): void {
  for (let i = 0; i < count; i++) {
    const x = rng.range(0, w);
    const y0 = rng.range(0, h * 0.5);
    const len = rng.range(h * 0.15, h * 0.6);
    const wd = rng.range(1, 5);
    const grad = g.createLinearGradient(0, y0, 0, y0 + len);
    grad.addColorStop(0, color.replace('ALPHA', String(alpha)));
    grad.addColorStop(1, color.replace('ALPHA', '0'));
    g.fillStyle = grad;
    g.fillRect(x, y0, wd, len);
  }
}

function concreteCanvas(rng: Rng, base: [number, number, number], size = 256): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  g.fillRect(0, 0, size, size);
  // large tonal blotches
  for (let i = 0; i < 26; i++) {
    const r = rng.range(20, 70);
    const grad = g.createRadialGradient(rng.range(0, size), rng.range(0, size), 0, 0, 0, r);
    const v = rng.range(-16, 14);
    grad.addColorStop(0, `rgba(${base[0] + v},${base[1] + v},${base[2] + v},0.35)`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    const cx = rng.range(0, size);
    const cy = rng.range(0, size);
    const g2 = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    g2.addColorStop(0, `rgba(${base[0] + v},${base[1] + v},${base[2] + v},0.32)`);
    g2.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = g2;
    g.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  addNoise(g, size, size, rng, 22);
  speckle(g, size, size, rng, 260, ['rgba(12,14,16,0.35)', 'rgba(140,146,150,0.18)', 'rgba(60,64,68,0.4)'], 2.2);
  streaks(g, size, size, rng, 12, 'rgba(10,12,14,ALPHA)', 0.32);
  // form seams
  g.strokeStyle = 'rgba(10,12,14,0.5)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(0, size * 0.52);
  g.lineTo(size, size * 0.52);
  g.stroke();
  g.strokeStyle = 'rgba(160,166,170,0.08)';
  g.beginPath();
  g.moveTo(0, size * 0.52 + 2);
  g.lineTo(size, size * 0.52 + 2);
  g.stroke();
  return c;
}

function plateCanvas(rng: Rng, size = 256): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  g.fillStyle = '#39434b';
  g.fillRect(0, 0, size, size);
  addNoise(g, size, size, rng, 18);
  // panel seams
  g.strokeStyle = 'rgba(8,10,12,0.75)';
  g.lineWidth = 3;
  for (let k = 0; k < 2; k++) {
    const p = (k + 0.5) * (size / 2);
    g.beginPath(); g.moveTo(0, p); g.lineTo(size, p); g.stroke();
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, size); g.stroke();
  }
  g.strokeStyle = 'rgba(120,130,138,0.14)';
  g.lineWidth = 1;
  for (let k = 0; k < 2; k++) {
    const p = (k + 0.5) * (size / 2) + 2;
    g.beginPath(); g.moveTo(0, p); g.lineTo(size, p); g.stroke();
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, size); g.stroke();
  }
  // rivets
  g.fillStyle = 'rgba(10,12,14,0.8)';
  for (let x = 10; x < size; x += 32) {
    for (let y = 10; y < size; y += 32) {
      g.beginPath(); g.arc(x, y, 1.7, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(150,158,164,0.25)';
      g.beginPath(); g.arc(x - 0.6, y - 0.6, 0.8, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(10,12,14,0.8)';
    }
  }
  speckle(g, size, size, rng, 90, ['rgba(10,12,14,0.35)', 'rgba(120,126,130,0.12)'], 3);
  // scuffs
  g.strokeStyle = 'rgba(150,156,160,0.10)';
  for (let i = 0; i < 18; i++) {
    g.lineWidth = rng.range(0.5, 1.4);
    g.beginPath();
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    g.moveTo(x, y);
    g.lineTo(x + rng.range(-30, 30), y + rng.range(-8, 8));
    g.stroke();
  }
  return c;
}

function ribsCanvas(rng: Rng, base: [number, number, number], size = 256): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  const stripeW = size / 8;
  for (let x = 0; x < size; x++) {
    const t = (x % stripeW) / stripeW;
    const shade = 0.78 + 0.28 * Math.sin(t * Math.PI);
    g.fillStyle = `rgb(${Math.round(base[0] * shade)},${Math.round(base[1] * shade)},${Math.round(base[2] * shade)})`;
    g.fillRect(x, 0, 1, size);
  }
  // horizontal rails top & bottom
  g.fillStyle = 'rgba(10,12,14,0.45)';
  g.fillRect(0, 0, size, 10);
  g.fillRect(0, size - 12, size, 12);
  g.fillStyle = 'rgba(180,186,190,0.08)';
  g.fillRect(0, 10, size, 3);
  addNoise(g, size, size, rng, 16);
  // rust patches
  for (let i = 0; i < 9; i++) {
    const x = rng.range(0, size);
    const y = rng.range(size * 0.4, size);
    const r = rng.range(8, 34);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(112,62,34,0.42)');
    gr.addColorStop(1, 'rgba(112,62,34,0)');
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  streaks(g, size, size, rng, 8, 'rgba(90,48,26,ALPHA)', 0.35);
  // stencil block
  g.fillStyle = 'rgba(210,206,190,0.6)';
  g.font = 'bold 22px monospace';
  g.fillText(`VX-${rng.int(10, 89)}`, size * 0.56, size * 0.3);
  g.font = 'bold 11px monospace';
  g.fillText('RIG 07 / KEEP CLEAR', size * 0.56, size * 0.36);
  return c;
}

function crateCanvas(rng: Rng, size = 256): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  g.fillStyle = '#5c6357';
  g.fillRect(0, 0, size, size);
  addNoise(g, size, size, rng, 24);
  // frame
  g.strokeStyle = 'rgba(16,20,18,0.7)';
  g.lineWidth = 14;
  g.strokeRect(7, 7, size - 14, size - 14);
  g.strokeStyle = 'rgba(150,156,140,0.12)';
  g.lineWidth = 2;
  g.strokeRect(16, 16, size - 32, size - 32);
  // diagonal brace
  g.strokeStyle = 'rgba(20,24,22,0.5)';
  g.lineWidth = 10;
  g.beginPath(); g.moveTo(18, 18); g.lineTo(size - 18, size - 18); g.stroke();
  // hazard strip
  g.fillStyle = '#b98a2e';
  g.fillRect(18, size - 52, size - 36, 14);
  g.fillStyle = 'rgba(14,16,16,0.85)';
  for (let x = 18; x < size - 40; x += 22) {
    g.beginPath();
    g.moveTo(x, size - 38); g.lineTo(x + 10, size - 52); g.lineTo(x + 20, size - 52); g.lineTo(x + 10, size - 38);
    g.closePath(); g.fill();
  }
  // stencil
  g.fillStyle = 'rgba(214,208,188,0.72)';
  g.font = 'bold 34px monospace';
  g.fillText('RIG 07', 30, 74);
  g.font = 'bold 16px monospace';
  g.fillText('MUNITIONS', 30, 98);
  g.fillText(`LOT ${rng.int(100, 999)}`, 30, 120);
  // arrows
  g.strokeStyle = 'rgba(214,208,188,0.5)';
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(190, 52); g.lineTo(190, 96); g.moveTo(180, 66); g.lineTo(190, 50); g.lineTo(200, 66); g.stroke();
  streaks(g, size, size, rng, 6, 'rgba(12,14,12,ALPHA)', 0.3);
  return c;
}

function hazardCanvas(): HTMLCanvasElement {
  const { c, g } = makeCanvas(128, 32);
  g.fillStyle = '#a67c2a';
  g.fillRect(0, 0, 128, 32);
  g.fillStyle = '#15181a';
  for (let x = -32; x < 160; x += 32) {
    g.beginPath();
    g.moveTo(x, 32); g.lineTo(x + 16, 0); g.lineTo(x + 32, 0); g.lineTo(x + 16, 32);
    g.closePath(); g.fill();
  }
  return c;
}

function metalCanvas(rng: Rng, base: [number, number, number], size = 256): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  g.fillRect(0, 0, size, size);
  addNoise(g, size, size, rng, 14);
  // brushed streaks
  for (let i = 0; i < 140; i++) {
    g.strokeStyle = rng.chance(0.5) ? 'rgba(200,210,216,0.05)' : 'rgba(8,10,12,0.12)';
    g.lineWidth = 1;
    const y = rng.range(0, size);
    g.beginPath(); g.moveTo(rng.range(0, size), y); g.lineTo(rng.range(0, size), y + rng.range(-2, 2)); g.stroke();
  }
  // panel lines
  g.strokeStyle = 'rgba(8,10,12,0.6)';
  g.lineWidth = 2;
  g.strokeRect(4, 4, size - 8, size - 8);
  g.beginPath(); g.moveTo(0, size / 2); g.lineTo(size, size / 2); g.stroke();
  // bolts
  g.fillStyle = 'rgba(12,14,16,0.85)';
  for (const [x, y] of [[14, 14], [size - 14, 14], [14, size - 14], [size - 14, size - 14]]) {
    g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
  }
  streaks(g, size, size, rng, 10, 'rgba(96,52,28,ALPHA)', 0.28);
  return c;
}

function wetRoughCanvas(rng: Rng, size = 256): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  g.fillStyle = 'rgb(205,205,205)';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 46; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const rx = rng.range(12, 58);
    const ry = rx * rng.range(0.4, 1);
    const gr = g.createRadialGradient(x, y, rx * 0.15, x, y, rx);
    gr.addColorStop(0, 'rgba(70,70,70,0.85)');
    gr.addColorStop(0.7, 'rgba(110,110,110,0.55)');
    gr.addColorStop(1, 'rgba(205,205,205,0)');
    g.save();
    g.translate(x, y);
    g.scale(1, ry / rx);
    g.translate(-x, -y);
    g.fillStyle = gr;
    g.fillRect(x - rx, y - rx, rx * 2, rx * 2);
    g.restore();
  }
  addNoise(g, size, size, rng, 20);
  return c;
}

function grimeRoughCanvas(rng: Rng, size = 128): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  g.fillStyle = 'rgb(215,215,215)';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 30; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const r = rng.range(8, 36);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(120,120,120,0.6)');
    gr.addColorStop(1, 'rgba(215,215,215,0)');
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}

/** Sobel-filtered normal map from a grayscale height canvas. */
function heightToNormalCanvas(src: HTMLCanvasElement, strength = 2.2): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const sg = src.getContext('2d') as Ctx2D;
  const data = sg.getImageData(0, 0, w, h).data;
  const { c, g } = makeCanvas(w, h);
  const out = g.createImageData(w, h);
  const lum = (x: number, y: number): number => {
    const xx = (x + w) % w;
    const yy = (y + h) % h;
    return data[(yy * w + xx) * 4] / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (lum(x - 1, y) - lum(x + 1, y)) * strength;
      const dy = (lum(x, y - 1) - lum(x, y + 1)) * strength;
      const len = Math.sqrt(dx * dx + dy * dy + 1);
      const i = (y * w + x) * 4;
      out.data[i] = Math.round(((dx / len) * 0.5 + 0.5) * 255);
      out.data[i + 1] = Math.round(((dy / len) * 0.5 + 0.5) * 255);
      out.data[i + 2] = Math.round(((1 / len) * 0.5 + 0.5) * 255);
      out.data[i + 3] = 255;
    }
  }
  g.putImageData(out, 0, 0);
  return c;
}

function heightCanvas(rng: Rng, size = 128): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  g.fillStyle = 'rgb(128,128,128)';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 420; i++) {
    const v = Math.round(rng.range(70, 190));
    g.fillStyle = `rgb(${v},${v},${v})`;
    const r = rng.range(1, 6);
    g.beginPath();
    g.arc(rng.range(0, size), rng.range(0, size), r, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

function decalCanvas(): HTMLCanvasElement {
  const { c, g } = makeCanvas(64, 64);
  const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  gr.addColorStop(0, 'rgba(6,7,8,0.95)');
  gr.addColorStop(0.35, 'rgba(10,11,12,0.75)');
  gr.addColorStop(0.7, 'rgba(14,15,16,0.28)');
  gr.addColorStop(1, 'rgba(16,17,18,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(4,5,6,0.9)';
  g.beginPath();
  g.arc(32, 32, 5, 0, Math.PI * 2);
  g.fill();
  return c;
}

function glowCanvas(size = 64): HTMLCanvasElement {
  const { c, g } = makeCanvas(size, size);
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.25, 'rgba(255,236,190,0.9)');
  gr.addColorStop(0.55, 'rgba(255,170,70,0.35)');
  gr.addColorStop(1, 'rgba(255,120,30,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  return c;
}

function skyCanvas(rng: Rng): HTMLCanvasElement {
  const w = 1024;
  const h = 512;
  const { c, g } = makeCanvas(w, h);
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#0c131b');
  grad.addColorStop(0.3, '#1d2935');
  grad.addColorStop(0.5, '#384957');
  grad.addColorStop(0.6, '#5f6b75');
  grad.addColorStop(0.66, '#3b4650');
  grad.addColorStop(0.8, '#1a222a');
  grad.addColorStop(1, '#0b1014');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  // storm cloud bands
  for (let i = 0; i < 90; i++) {
    const x = rng.range(0, w);
    const y = rng.range(h * 0.12, h * 0.58);
    const rx = rng.range(60, 230);
    const ry = rng.range(8, 34);
    const dark = rng.chance(0.6);
    const gr = g.createRadialGradient(x, y, 0, x, y, rx);
    gr.addColorStop(0, dark ? 'rgba(6,9,12,0.5)' : 'rgba(96,108,120,0.16)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save();
    g.translate(x, y);
    g.scale(1, ry / rx);
    g.translate(-x, -y);
    g.fillStyle = gr;
    g.fillRect(x - rx, y - rx, rx * 2, rx * 2);
    g.restore();
  }
  // dusky amber afterglow low on one side
  const glow = g.createRadialGradient(w * 0.68, h * 0.6, 0, w * 0.68, h * 0.6, w * 0.3);
  glow.addColorStop(0, 'rgba(196,120,62,0.34)');
  glow.addColorStop(0.5, 'rgba(150,86,48,0.14)');
  glow.addColorStop(1, 'rgba(120,70,40,0)');
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
  return c;
}

function labelCanvas(text: string, color: string, w = 256, h = 64): HTMLCanvasElement {
  const { c, g } = makeCanvas(w, h);
  g.clearRect(0, 0, w, h);
  g.font = '600 34px "Barlow Condensed", "Arial Narrow", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(6,8,10,0.55)';
  g.fillText(text, w / 2 + 2, h / 2 + 3);
  g.fillStyle = color;
  g.fillText(text, w / 2, h / 2);
  return c;
}

export interface SharedTextures {
  concrete: THREE.CanvasTexture;
  concreteDark: THREE.CanvasTexture;
  plate: THREE.CanvasTexture;
  ribs: THREE.CanvasTexture;
  ribsDark: THREE.CanvasTexture;
  ribsRust: THREE.CanvasTexture;
  crate: THREE.CanvasTexture;
  hazard: THREE.CanvasTexture;
  metal: THREE.CanvasTexture;
  metalDark: THREE.CanvasTexture;
  tank: THREE.CanvasTexture;
  wetRough: THREE.CanvasTexture;
  grimeRough: THREE.CanvasTexture;
  normal: THREE.CanvasTexture;
  decal: THREE.CanvasTexture;
  glow: THREE.CanvasTexture;
  sky: THREE.CanvasTexture;
}

export function buildSharedTextures(aniso: number): SharedTextures {
  const rng = new Rng(0xb1ac41);
  const height = heightCanvas(rng, 128);
  const normalCanvas = heightToNormalCanvas(height, 2.4);
  const hazardC = hazardCanvas();
  const hzTex = toTex(hazardC, { aniso });
  hzTex.wrapS = THREE.RepeatWrapping;
  hzTex.wrapT = THREE.ClampToEdgeWrapping;
  return {
    concrete: toTex(concreteCanvas(rng, [98, 106, 114]), { aniso }),
    concreteDark: toTex(concreteCanvas(rng, [74, 82, 90]), { aniso }),
    plate: toTex(plateCanvas(rng), { aniso }),
    ribs: toTex(ribsCanvas(rng, [90, 112, 124]), { aniso }),
    ribsDark: toTex(ribsCanvas(rng, [72, 86, 96]), { aniso }),
    ribsRust: toTex(ribsCanvas(rng, [134, 82, 56]), { aniso }),
    crate: toTex(crateCanvas(rng), { aniso }),
    hazard: hzTex,
    metal: toTex(metalCanvas(rng, [96, 110, 120]), { aniso }),
    metalDark: toTex(metalCanvas(rng, [64, 74, 82]), { aniso }),
    tank: toTex(metalCanvas(rng, [140, 144, 138]), { aniso }),
    wetRough: toTex(wetRoughCanvas(rng), { srgb: false, aniso }),
    grimeRough: toTex(grimeRoughCanvas(rng), { srgb: false, aniso }),
    normal: toTex(normalCanvas, { srgb: false, aniso }),
    decal: toTex(decalCanvas(), { srgb: true, repeat: false, aniso }),
    glow: toTex(glowCanvas(), { srgb: true, repeat: false, aniso }),
    sky: toTex(skyCanvas(rng), { srgb: true, repeat: false, aniso: 2 }),
  };
}

export function labelTexture(text: string, color: string): THREE.CanvasTexture {
  const t = toTex(labelCanvas(text, color), { srgb: true, repeat: false, aniso: 2 });
  return t;
}

// ---------- Geometry helpers ----------

function roundedRectShape(hw: number, hh: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

/** Box with beveled edges; UVs scaled so one texture tile spans 1/uvDensity metres. */
export function beveledBoxGeometry(
  w: number, h: number, d: number, bevel = 0.05, uvDensity = 0.45, round = true,
): THREE.BufferGeometry {
  const r = Math.min(bevel, w * 0.3, h * 0.3, d * 0.3);
  if (r < 0.004 || !round) {
    return tiledBoxGeometry(w, h, d, uvDensity);
  }
  const hw = w / 2 - r;
  const hh = h / 2 - r;
  const shape = roundedRectShape(hw, hh, Math.min(r, hw, hh));
  const depth = Math.max(0.001, d - r * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r,
    bevelSegments: 1,
    curveSegments: 2,
    steps: 1,
  });
  geo.translate(0, 0, -(depth / 2));
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uvDensity, uv.getY(i) * uvDensity);
  geo.computeVertexNormals();
  return geo;
}

/** Standard box with UVs scaled per metre so textures tile consistently. */
export function tiledBoxGeometry(w: number, h: number, d: number, density = 0.4): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  // Face order in BoxGeometry: +x, -x, +y, -y, +z, -z (4 verts each)
  const faceDims: [number, number][] = [
    [d, h], [d, h], [w, d], [w, d], [w, h], [w, h],
  ];
  for (let f = 0; f < 6; f++) {
    const [fu, fv] = faceDims[f];
    for (let k = 0; k < 4; k++) {
      const idx = f * 4 + k;
      uv.setXY(idx, uv.getX(idx) * fu * density, uv.getY(idx) * fv * density);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

/** Extruded flat shape (for gun parts / silhouettes) centered in depth. */
export function extrudeShape(
  pts: [number, number][], depth: number, bevel = 0.008, uvDensity = 2,
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, depth - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
    curveSegments: 2,
  });
  geo.translate(0, 0, -(depth - bevel * 2) / 2);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uvDensity, uv.getY(i) * uvDensity);
  geo.computeVertexNormals();
  return geo;
}

export function disposeObject(root: THREE.Object3D, disposeMaterials = true): void {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    if (disposeMaterials && mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) m.dispose();
    }
  });
}
