// Keyboard + mouse input with Pointer Lock and click-drag fallback; touch writes into `touch`.

import { DEFAULT_KEYBINDS, type Keybinds } from './settings';

export type InputAction =
  | 'jump' | 'crouch' | 'reload' | 'swap' | 'frag' | 'flash' | 'streak' | 'scoreboard' | 'pause';

export interface TouchState {
  active: boolean;
  moveX: number;
  moveZ: number;
  lookDX: number;
  lookDY: number;
  fireHeld: boolean;
  adsHeld: boolean;
}

export class Input {
  readonly keys = new Set<string>();
  readonly pressed = new Set<InputAction>();
  mouseFireHeld = false;
  mouseAdsHeld = false;
  touch: TouchState = { active: false, moveX: 0, moveZ: 0, lookDX: 0, lookDY: 0, fireHeld: false, adsHeld: false };
  touchMode = false;
  pointerLocked = false;
  dragMode = false;
  lookDX = 0;
  lookDY = 0;
  enabled = false;
  keybinds: Keybinds = { ...DEFAULT_KEYBINDS };

  onGesture: (() => void) | null = null;
  onPointerUnlock: (() => void) | null = null;

  private canvas: HTMLCanvasElement | null = null;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private hadLock = false;
  private bound = false;

  attach(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    if (this.bound) return;
    this.bound = true;
    window.addEventListener('keydown', this.onKeyDown, { passive: false });
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    canvas.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('mousemove', this.onMouseMove);
    canvas.addEventListener('contextmenu', this.onContext);
    document.addEventListener('pointerlockchange', this.onLockChange);
    document.addEventListener('pointerlockerror', this.onLockError);
  }

  detach(): void {
    if (!this.bound) return;
    this.bound = false;
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    this.canvas?.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mouseup', this.onMouseUp);
    window.removeEventListener('mousemove', this.onMouseMove);
    this.canvas?.removeEventListener('contextmenu', this.onContext);
    document.removeEventListener('pointerlockchange', this.onLockChange);
    document.removeEventListener('pointerlockerror', this.onLockError);
  }

  private onContext = (e: Event): void => {
    e.preventDefault();
  };

  private onBlur = (): void => {
    this.keys.clear();
    this.mouseFireHeld = false;
    this.mouseAdsHeld = false;
    this.dragging = false;
    this.touch.fireHeld = false;
    this.touch.adsHeld = false;
    this.touch.moveX = 0;
    this.touch.moveZ = 0;
  };

  private actionForCode(code: string): InputAction | null {
    const k = this.keybinds;
    if (code === k.jump) return 'jump';
    if (code === k.crouch) return 'crouch';
    if (code === k.reload) return 'reload';
    if (code === k.swap) return 'swap';
    if (code === k.frag) return 'frag';
    if (code === k.flash) return 'flash';
    if (code === k.streak) return 'streak';
    if (code === k.scoreboard) return 'scoreboard';
    if (code === 'Escape' || code === 'KeyP') return 'pause';
    if (code === 'Digit1' || code === 'Digit2') return 'swap';
    return null;
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    this.onGesture?.();
    const target = e.target as HTMLElement | null;
    const typing = !!target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
    if (typing) return;
    if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && this.enabled) e.preventDefault();
    if (e.code === 'Escape') {
      // Escape requests pause in every mode; if the browser also releases Pointer Lock,
      // the lock-change handler pauses too (Game.pause is idempotent).
      this.pressed.add('pause');
      return;
    }
    this.keys.add(e.code);
    if (e.repeat) return;
    const act = this.actionForCode(e.code);
    if (act) this.pressed.add(act);
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onMouseDown = (e: MouseEvent): void => {
    this.onGesture?.();
    if ((e.target as HTMLElement)?.closest?.('.screen.active, .touch-ui, .ui-block')) return;
    if (e.button === 0) {
      this.mouseFireHeld = true;
      if (!this.pointerLocked && !this.touchMode) {
        // Drag-look fallback: track until mouseup, and attempt pointer lock when allowed.
        if (!this.dragMode && this.enabled) this.requestPointerLock();
        if (!this.pointerLocked) {
          this.dragging = true;
          this.lastX = e.clientX;
          this.lastY = e.clientY;
        }
      }
    } else if (e.button === 2) {
      this.mouseAdsHeld = true;
    }
  };

  private onMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) {
      this.mouseFireHeld = false;
      this.dragging = false;
    } else if (e.button === 2) {
      this.mouseAdsHeld = false;
    }
  };

  private onMouseMove = (e: MouseEvent): void => {
    if (this.touchMode) return;
    if (this.pointerLocked) {
      this.lookDX += e.movementX || 0;
      this.lookDY += e.movementY || 0;
    } else if (this.dragging) {
      this.lookDX += e.clientX - this.lastX;
      this.lookDY += e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
    }
  };

  private onLockChange = (): void => {
    const locked = this.canvas !== null && document.pointerLockElement === this.canvas;
    const was = this.pointerLocked;
    this.pointerLocked = locked;
    if (locked) this.hadLock = true;
    if (was && !locked) {
      this.mouseFireHeld = false;
      this.mouseAdsHeld = false;
      this.onPointerUnlock?.();
    }
  };

  private onLockError = (): void => {
    // Pointer lock blocked (iframe sandbox, iOS): fall back cleanly to click-drag look.
    this.dragMode = true;
    this.pointerLocked = false;
  };

  requestPointerLock(): void {
    const c = this.canvas;
    if (!c || this.touchMode) return;
    if (document.pointerLockElement === c) return;
    try {
      const res = c.requestPointerLock() as unknown as Promise<void> | undefined;
      if (res && typeof res.catch === 'function') res.catch(() => { this.dragMode = true; });
    } catch {
      this.dragMode = true;
    }
  }

  exitPointerLock(): void {
    if (document.pointerLockElement) {
      try { document.exitPointerLock(); } catch { /* noop */ }
    }
    this.pointerLocked = false;
  }

  /** Consume accumulated look deltas (in raw pixels / touch points). */
  consumeLook(): { dx: number; dy: number } {
    const dx = this.lookDX + this.touch.lookDX;
    const dy = this.lookDY + this.touch.lookDY;
    this.lookDX = 0;
    this.lookDY = 0;
    this.touch.lookDX = 0;
    this.touch.lookDY = 0;
    return { dx, dy };
  }

  press(action: InputAction): void {
    this.pressed.add(action);
  }

  consumePressed(): Set<InputAction> {
    const p = new Set(this.pressed);
    this.pressed.clear();
    return p;
  }

  clear(): void {
    this.keys.clear();
    this.pressed.clear();
    this.mouseFireHeld = false;
    this.mouseAdsHeld = false;
    this.dragging = false;
    this.lookDX = 0;
    this.lookDY = 0;
    this.touch.moveX = 0;
    this.touch.moveZ = 0;
    this.touch.lookDX = 0;
    this.touch.lookDY = 0;
    this.touch.fireHeld = false;
    this.touch.adsHeld = false;
  }

  get fireHeld(): boolean {
    return this.mouseFireHeld || this.touch.fireHeld;
  }

  get adsHeld(): boolean {
    return this.mouseAdsHeld || this.touch.adsHeld;
  }
}
