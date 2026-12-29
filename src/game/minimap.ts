// Tactical minimap: static Rig 07 layout + live actor blips, gunfire pings, UAV/SkyEye reveals.

import { MAP_BOXES, MAP_CFG, type MatTag } from '../sim/mapData';
import type { Match } from './match';

const W = 336;
const H = 221;
const SX = W / MAP_CFG.sizeX;
const SY = H / MAP_CFG.sizeZ;

const MAT_FILL: Record<MatTag, string> = {
  wall: '#3a444c',
  concrete: '#3d474f',
  lintel: '#3d474f',
  roof: '#222c34',
  container: '#33464f',
  containerDark: '#2c3a42',
  containerRust: '#5a3a2b',
  crate: '#41473f',
  barrier: '#566068',
  catbarrier: '#566068',
  pump: '#31414a',
  console: '#2a343b',
  rack: '#2a343b',
  table: '#2a343b',
  leg: '#2a343b',
  deck: '#2f4049',
  tank: '#3c4a50',
};

function mx(x: number): number {
  return (x + MAP_CFG.halfX) * SX;
}

function my(z: number): number {
  return (z + MAP_CFG.halfZ) * SY;
}

export class Minimap {
  private ctx: CanvasRenderingContext2D;
  private bg: HTMLCanvasElement;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    this.bg = document.createElement('canvas');
    this.bg.width = W;
    this.bg.height = H;
    this.paintStatic();
  }

  private paintStatic(): void {
    const g = this.bg.getContext('2d') as CanvasRenderingContext2D;
    g.fillStyle = '#081014';
    g.fillRect(0, 0, W, H);
    // deck
    g.fillStyle = '#10191f';
    g.fillRect(mx(-35), my(-23), 70 * SX, 46 * SY);
    // subtle 10m grid
    g.strokeStyle = 'rgba(255,255,255,0.035)';
    g.lineWidth = 1;
    for (let x = -30; x <= 30; x += 10) {
      g.beginPath();
      g.moveTo(mx(x), my(-23));
      g.lineTo(mx(x), my(23));
      g.stroke();
    }
    for (let z = -20; z <= 20; z += 10) {
      g.beginPath();
      g.moveTo(mx(-35), my(z));
      g.lineTo(mx(35), my(z));
      g.stroke();
    }
    // ramps
    g.fillStyle = 'rgba(90,120,134,0.35)';
    g.fillRect(mx(12), my(14), 4 * SX, 6 * SY);
    g.fillRect(mx(12), my(-20), 4 * SX, 6 * SY);
    // boxes (skip roof/lintels to keep the floor plan readable)
    for (const b of MAP_BOXES) {
      if (b.mat === 'roof' || b.mat === 'lintel' || b.mat === 'leg') continue;
      const x = mx(b.minX);
      const y = my(b.minZ);
      const w = Math.max(1.5, (b.maxX - b.minX) * SX);
      const h = Math.max(1.5, (b.maxZ - b.minZ) * SY);
      g.fillStyle = MAT_FILL[b.mat] ?? '#33444d';
      g.fillRect(x, y, w, h);
      if (b.mat === 'container' || b.mat === 'containerDark' || b.mat === 'containerRust' || b.mat === 'crate' || b.mat === 'barrier' || b.mat === 'pump' || b.mat === 'catbarrier' || b.mat === 'tank') {
        g.strokeStyle = 'rgba(0,0,0,0.45)';
        g.lineWidth = 1;
        g.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      }
    }
    // interior accent
    g.strokeStyle = 'rgba(240,166,58,0.55)';
    g.lineWidth = 1.5;
    g.strokeRect(mx(-6), my(-5), 12 * SX, 10 * SY);
  }

  private blip(x: number, z: number): { px: number; pz: number } {
    return { px: mx(x), pz: my(z) };
  }

  draw(match: Match): void {
    const g = this.ctx;
    g.clearRect(0, 0, W, H);
    g.drawImage(this.bg, 0, 0);
    const now = match.now;
    const p = match.player;
    const reveal = match.revealUntil() > now;
    const active = p.streak.active;

    // UAV sweep wedge while active
    if (active && active.id === 'uav') {
      const ang = (now * 2.4) % (Math.PI * 2);
      const cxp = mx(p.x);
      const cyp = my(p.z);
      g.save();
      g.beginPath();
      g.moveTo(cxp, cyp);
      g.arc(cxp, cyp, 260, ang, ang + 0.5);
      g.closePath();
      const grad = g.createRadialGradient(cxp, cyp, 10, cxp, cyp, 260);
      grad.addColorStop(0, 'rgba(127,180,201,0.28)');
      grad.addColorStop(1, 'rgba(127,180,201,0)');
      g.fillStyle = grad;
      g.fill();
      g.restore();
    }
    if (reveal) {
      g.strokeStyle = 'rgba(127,180,201,0.55)';
      g.lineWidth = 2;
      g.strokeRect(2, 2, W - 4, H - 4);
    }

    // Actors
    for (const a of match.actors) {
      if (!a.alive || a.isPlayer) continue;
      const { px, pz } = this.blip(a.x, a.z);
      if (a.team === p.team) {
        g.fillStyle = '#7fb4c9';
        g.beginPath();
        g.arc(px, pz, 3.6, 0, Math.PI * 2);
        g.fill();
      } else {
        const firedPing = now < a.pingedUntil;
        const damagedPing = now - p.lastAttackerAt < 1.4 && p.lastAttackerId === a.id;
        if (!reveal && !firedPing && !damagedPing) continue;
        const alpha = reveal ? 1 : firedPing ? Math.max(0.25, (a.pingedUntil - now) / 1.6) : 0.85;
        g.globalAlpha = alpha;
        g.fillStyle = '#e0663a';
        g.save();
        g.translate(px, pz);
        g.rotate(Math.PI / 4);
        g.fillRect(-3.6, -3.6, 7.2, 7.2);
        g.restore();
        if (reveal) {
          g.strokeStyle = 'rgba(224,102,58,0.7)';
          g.lineWidth = 1.5;
          g.beginPath();
          g.arc(px, pz, 7 + Math.sin(now * 6 + a.id) * 1.5, 0, Math.PI * 2);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
    }

    // Player arrow + view cone
    const pp = this.blip(p.x, p.z);
    g.save();
    g.translate(pp.px, pp.pz);
    g.rotate(-p.yaw);
    g.fillStyle = 'rgba(240,166,58,0.16)';
    g.beginPath();
    g.moveTo(0, 0);
    g.arc(0, 0, 36, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5);
    g.closePath();
    g.fill();
    g.fillStyle = '#f4efe2';
    g.strokeStyle = 'rgba(0,0,0,0.7)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, -8);
    g.lineTo(5.6, 6);
    g.lineTo(0, 3.2);
    g.lineTo(-5.6, 6);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  }
}
