// Landscape touch controls: virtual stick, drag-look, drag-while-firing fire button and action buttons.

import type { Input } from './input';
import { DEFAULT_TOUCH_LAYOUT, saveTouchLayout, type Settings, type TouchLayout } from './settings';

export class TouchControls {
  private stick = document.getElementById('touch-stick') as HTMLElement;
  private knob = document.getElementById('touch-stick-knob') as HTMLElement;
  private look = document.getElementById('touch-look') as HTMLElement;
  private root = document.getElementById('touch-ui') as HTMLElement;
  private fireBtn = document.getElementById('t-fire') as HTMLButtonElement;
  private adsBtn = document.getElementById('t-ads') as HTMLButtonElement;
  private crouchBtn = document.getElementById('t-crouch') as HTMLButtonElement;
  private streakBtn = document.getElementById('t-streak') as HTMLButtonElement;
  private scoreBtn = document.getElementById('t-score') as HTMLButtonElement;

  private stickId: number | null = null;
  private stickCX = 0;
  private stickCY = 0;
  private lookId: number | null = null;
  private lookX = 0;
  private lookY = 0;
  private fireId: number | null = null;
  private fireLastX = 0;
  private fireLastY = 0;
  private adsOn = false;
  private scoreOn = false;
  readonly layout: TouchLayout = { ...DEFAULT_TOUCH_LAYOUT };

  constructor(private input: Input, private getSettings: () => Settings) {
    this.bindStick();
    this.bindLook();
    this.bindFire();
    this.bindButtons();
    this.applyOpacity(this.getSettings().touchOpacity);
  }

  applyOpacity(v: number): void {
    this.root.style.setProperty('--t-op', String(v));
  }

  resetOpacity(): void {
    const s = this.getSettings();
    s.touchOpacity = 0.72;
    this.applyOpacity(s.touchOpacity);
    Object.assign(this.layout, DEFAULT_TOUCH_LAYOUT);
    saveTouchLayout(this.layout);
  }

  setVisible(v: boolean): void {
    this.root.classList.toggle('hidden', !v);
    if (!v) this.releaseAll();
  }

  releaseAll(): void {
    this.stickId = null;
    this.lookId = null;
    this.fireId = null;
    this.input.touch.moveX = 0;
    this.input.touch.moveZ = 0;
    this.input.touch.fireHeld = false;
    this.input.touch.active = false;
    this.input.touch.lookDX = 0;
    this.input.touch.lookDY = 0;
    this.knob.style.transform = 'translate(0px, 0px)';
    this.adsOn = false;
    this.input.touch.adsHeld = false;
    this.adsBtn.classList.remove('on');
    this.fireBtn.classList.remove('pressed');
    this.scoreOn = false;
    this.scoreBtn.classList.remove('on');
  }

  private touch(e: PointerEvent): void {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      this.input.touchMode = true;
      this.input.touch.active = true;
    }
  }

  private bindStick(): void {
    const el = this.stick;
    const R = 44;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.touch(e);
      if (this.stickId !== null) return;
      this.stickId = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      const r = el.getBoundingClientRect();
      this.stickCX = r.left + r.width / 2;
      this.stickCY = r.top + r.height / 2;
      el.classList.add('pressed');
      this.updateStick(e.clientX, e.clientY, R);
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stickId) return;
      e.preventDefault();
      this.updateStick(e.clientX, e.clientY, R);
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.stickId) return;
      this.stickId = null;
      this.input.touch.moveX = 0;
      this.input.touch.moveZ = 0;
      this.knob.style.transform = 'translate(0px, 0px)';
      el.classList.remove('pressed');
      this.checkActive();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
  }

  private updateStick(x: number, y: number, R: number): void {
    let dx = x - this.stickCX;
    let dy = y - this.stickCY;
    const len = Math.hypot(dx, dy);
    if (len > R) { dx = (dx / len) * R; dy = (dy / len) * R; }
    this.knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    // deadzone + rescale
    const nx = dx / R;
    const ny = dy / R;
    const mag = Math.hypot(nx, ny);
    if (mag < 0.14) {
      this.input.touch.moveX = 0;
      this.input.touch.moveZ = 0;
    } else {
      const scaled = Math.min(1, (mag - 0.14) / 0.78);
      this.input.touch.moveX = (nx / mag) * scaled;
      this.input.touch.moveZ = (-ny / mag) * scaled;
    }
  }

  private bindLook(): void {
    const el = this.look;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.touch(e);
      if (this.lookId !== null) return;
      this.lookId = e.pointerId;
      this.lookX = e.clientX;
      this.lookY = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookId) return;
      e.preventDefault();
      this.input.touch.lookDX += (e.clientX - this.lookX) * 1.15;
      this.input.touch.lookDY += (e.clientY - this.lookY) * 1.15;
      this.lookX = e.clientX;
      this.lookY = e.clientY;
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.lookId) return;
      this.lookId = null;
      this.checkActive();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
  }

  private bindFire(): void {
    const el = this.fireBtn;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.touch(e);
      if (this.fireId !== null) return;
      this.fireId = e.pointerId;
      this.fireLastX = e.clientX;
      this.fireLastY = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      this.input.touch.fireHeld = true;
      el.classList.add('pressed');
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.fireId) return;
      e.preventDefault();
      // Drag-while-firing: moving the thumb on the fire button also aims.
      this.input.touch.lookDX += (e.clientX - this.fireLastX) * 1.05;
      this.input.touch.lookDY += (e.clientY - this.fireLastY) * 1.05;
      this.fireLastX = e.clientX;
      this.fireLastY = e.clientY;
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.fireId) return;
      this.fireId = null;
      this.input.touch.fireHeld = false;
      el.classList.remove('pressed');
      this.checkActive();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
  }

  private tapHold(btn: HTMLElement, down: () => void, up?: () => void): void {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.touch(e);
      btn.classList.add('pressed');
      down();
    });
    const end = () => {
      btn.classList.remove('pressed');
      up?.();
    };
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointercancel', end);
    btn.addEventListener('pointerleave', end);
  }

  private bindButtons(): void {
    const press = (id: string) => document.getElementById(id) as HTMLElement;
    this.tapHold(press('t-jump'), () => this.input.press('jump'));
    this.tapHold(press('t-crouch'), () => {
      this.input.press('crouch');
      this.crouchBtn.classList.toggle('on');
    });
    this.tapHold(press('t-reload'), () => this.input.press('reload'));
    this.tapHold(press('t-swap'), () => this.input.press('swap'));
    this.tapHold(press('t-frag'), () => this.input.press('frag'));
    this.tapHold(press('t-flash'), () => this.input.press('flash'));
    this.tapHold(press('t-streak'), () => this.input.press('streak'));
    this.tapHold(press('t-pause'), () => this.onPause?.());
    // ADS toggles on tap
    this.adsBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.touch(e);
      this.adsOn = !this.adsOn;
      this.input.touch.adsHeld = this.adsOn;
      this.adsBtn.classList.toggle('on', this.adsOn);
    });
    this.scoreBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.touch(e);
      this.scoreOn = !this.scoreOn;
      this.scoreBtn.classList.toggle('on', this.scoreOn);
      this.onScoreToggle?.(this.scoreOn);
    });
  }

  onPause: (() => void) | null = null;
  onScoreToggle: ((on: boolean) => void) | null = null;

  setStreakReady(ready: boolean, count: number): void {
    this.streakBtn.classList.toggle('ready', ready);
    this.streakBtn.textContent = count > 0 ? `★${count}` : 'STREAK';
  }

  private checkActive(): void {
    const any = this.stickId !== null || this.lookId !== null || this.fireId !== null;
    this.input.touch.active = any || this.input.touch.active;
  }
}
