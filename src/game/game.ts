// Game orchestrator: boot, renderer/composer, state machine, menus, fixed-step loop, debug API.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import {
  FOV_CFG, MATCH_CFG, MAX_FRAME_DT, MAX_STEPS_PER_FRAME, QUALITY_CFG, SIM_DT, type Difficulty, type Quality, type StreakId, type Team,
} from '../config';
import { clamp, formatTime } from '../util';
import { WEAPONS, type WeaponId } from '../sim/weapons';
import { loadoutEffects, type Loadout } from '../sim/loadout';
import { streakLabel } from '../sim/scoring';
import { World } from './world';
import { Effects } from './effects';
import { AudioEngine } from './audio';
import { Input } from './input';
import { ViewModel } from './viewmodel';
import { Match, type KillEvent, type MatchHooks, type StreakEvent } from './match';
import { Hud } from './hud';
import { UI, type UiHost } from './ui';
import { TouchControls } from './touch';
import {
  DEFAULT_KEYBINDS, defaultSettings, loadKeybinds, loadLoadout, loadSettings, saveKeybinds, saveLoadout, saveSettings,
  type Keybinds, type Settings,
} from './settings';
import { installDebug } from './debug';

export type GameState = 'menu' | 'playing' | 'paused' | 'result';

export interface StartOptions {
  difficulty?: Difficulty;
  seed?: number;
  skipCountdown?: boolean;
  loadout?: Loadout;
  killsToWin?: number;
  durationSec?: number;
}

export class Game implements UiHost {
  readonly debugEnabled: boolean;
  renderer!: THREE.WebGLRenderer;
  camera!: THREE.PerspectiveCamera;
  world!: World;
  effects!: Effects;
  audio = new AudioEngine();
  input = new Input();
  viewmodel!: ViewModel;
  hud!: Hud;
  ui!: UI;
  touch!: TouchControls;
  match: Match | null = null;

  // UiHost data
  settings: Settings;
  keybinds: Keybinds;
  loopStyleLoadout: Loadout;
  state: GameState = 'menu';

  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private useBloom = false;
  private envTex: THREE.Texture | null = null;
  private accumulator = 0;
  private lastFrame = 0;
  private menuAngle = 1.2;
  private ending = false;
  private endTimer = 0;
  private pendingWinner: Team | null = null;
  private touchScoreOn = false;
  private seedBase = 1337;
  private matchCounter = 0;
  private musicStarted = false;
  private tensionAt = 0;
  private perfFrames = 0;
  private perfTime = 0;
  private perfText: string | null = null;
  private lastQuality = '';
  private forceTouch: boolean;
  private frames = 0;

  constructor() {
    const params = new URLSearchParams(location.search);
    this.debugEnabled = params.get('debug') === '1' || import.meta.env.DEV;
    this.forceTouch = params.get('touch') === '1';
    this.settings = loadSettings();
    this.keybinds = loadKeybinds();
    this.loopStyleLoadout = loadLoadout();
  }

  // ---------------- UiHost ----------------

  get loadout(): Loadout {
    return this.loopStyleLoadout;
  }

  getLoadout(): Loadout {
    return this.loopStyleLoadout;
  }

  setLoadout(l: Loadout): void {
    this.loopStyleLoadout = l;
    saveLoadout(l);
  }

  setKeybinds(k: Keybinds): void {
    this.keybinds = { ...k };
    this.input.keybinds = this.keybinds;
    saveKeybinds(this.keybinds);
  }

  resetSettings(): void {
    Object.assign(this.settings, defaultSettings());
  }

  onSettingsChanged(persist = true): void {
    this.applySettings(persist);
  }

  onUiSound(kind: 'ui' | 'ui_confirm'): void {
    this.audio.init();
    this.audio.play(kind);
  }

  // ---------------- boot ----------------

  boot(): void {
    const stage = document.getElementById('stage') as HTMLElement;
    const renderer = new THREE.WebGLRenderer({
      antialias: this.settings.quality !== 'low',
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
    this.renderer = renderer;
    renderer.info.autoReset = false;
    renderer.domElement.id = 'gl';
    renderer.domElement.setAttribute('aria-label', 'BLACKLINE game view');
    stage.appendChild(renderer.domElement);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / Math.max(1, window.innerHeight), 0.06, 460);

    this.world = new World(this.settings.quality);
    this.world.scene.add(this.camera);
    this.effects = new Effects(this.world.scene, this.world.tex, this.settings.quality);
    this.viewmodel = new ViewModel(this.camera);
    this.viewmodel.setWeapon('ar');
    this.viewmodel.root.visible = false;

    this.buildEnvironment();

    this.input.attach(renderer.domElement);
    this.input.keybinds = this.keybinds;
    this.input.onGesture = () => this.onFirstGesture();
    this.input.onPointerUnlock = () => {
      if (this.state === 'playing' && this.match && !this.ending && !this.input.touchMode) this.pause();
    };

    this.hud = new Hud();
    this.ui = new UI(this);
    this.touch = new TouchControls(this.input, () => this.settings);
    this.touch.onPause = () => {
      if (this.state === 'playing' && !this.ending) this.pause();
    };
    this.touch.onScoreToggle = (on) => {
      this.touchScoreOn = on;
    };
    this.hud.onStreakClick = () => {
      if (this.match && this.state === 'playing' && this.match.match.phase === 'playing') this.match.activateStreak(this.match.player);
    };

    window.addEventListener('resize', () => this.onResize());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'playing' && !this.ending) this.pause();
    });
    window.addEventListener('pointerdown', () => this.onFirstGesture(), { passive: true });
    window.addEventListener('keydown', () => this.onFirstGesture());

    this.applySettings(false);
    this.onResize();
    this.ui.refreshTitle();
    this.ui.show('title');
    if (this.debugEnabled) installDebug(this);
    this.lastFrame = performance.now();
    requestAnimationFrame(this.frame);
  }

  private buildEnvironment(): void {
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const envScene = new THREE.Scene();
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(60, 20, 12),
        new THREE.MeshBasicMaterial({ map: this.world.tex.sky, side: THREE.BackSide }),
      );
      envScene.add(sky);
      const rt = pmrem.fromScene(envScene, 0.04);
      this.envTex = rt.texture;
      sky.geometry.dispose();
      (sky.material as THREE.Material).dispose();
      pmrem.dispose();
    } catch {
      this.envTex = null;
    }
    (this.world.scene as unknown as { environmentIntensity: number }).environmentIntensity = 0.55;
  }

  private onFirstGesture(): void {
    this.audio.init();
    this.audio.resume();
    if (!this.musicStarted && this.audio.ready) {
      this.musicStarted = true;
      this.audio.startMusic(this.state === 'menu' ? 'menu' : 'match');
      this.audio.startAmbience();
    }
    this.applyAudio();
  }

  private applyAudio(): void {
    this.audio.setVolumes({ master: this.settings.master, music: this.settings.music, sfx: this.settings.sfx });
  }

  // ---------------- settings / quality ----------------

  applySettings(persist = true): void {
    const s = this.settings;
    s.sensitivity = clamp(s.sensitivity, 0.2, 3);
    s.fov = clamp(s.fov, FOV_CFG.min, FOV_CFG.max);
    s.master = clamp(s.master, 0, 1);
    s.music = clamp(s.music, 0, 1);
    s.sfx = clamp(s.sfx, 0, 1);
    s.touchOpacity = clamp(s.touchOpacity, 0.25, 1);
    if (persist) saveSettings(s);
    this.input.keybinds = this.keybinds;
    this.input.enabled = this.state === 'playing';
    this.applyAudio();
    this.touch?.applyOpacity(s.touchOpacity);
    if (this.renderer && this.world) this.applyQuality();
  }

  private applyQuality(): void {
    const q: Quality = this.settings.quality;
    const cfg = QUALITY_CFG[q];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cfg.dprCap));
    this.renderer.shadowMap.enabled = cfg.shadows;
    this.world.applyQuality(q);
    this.effects.setLow(q === 'low');
    this.world.scene.environment = cfg.env ? this.envTex : null;
    this.useBloom = cfg.bloom;
    if (cfg.bloom) {
      if (!this.composer) {
        this.composer = new EffectComposer(this.renderer);
        this.composer.addPass(new RenderPass(this.world.scene, this.camera));
        this.bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.32, 0.55, 1.0);
        this.composer.addPass(this.bloomPass);
        this.composer.addPass(new OutputPass());
      }
    }
    this.lastQuality = q;
    this.onResize();
  }

  private onResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h);
    if (this.composer) this.composer.setSize(w, h);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  // ---------------- match lifecycle ----------------

  private makeHooks(): MatchHooks {
    return {
      onStarted: () => {
        this.hud.showBanner('ENGAGE', 1.5);
        this.audio.play('deploy', { gain: 0.55 });
      },
      onEnded: (winner) => {
        this.pendingWinner = winner;
        this.endTimer = 1.25;
        this.ending = true;
        this.input.exitPointerLock();
        this.audio.stopTension();
        this.touch.setVisible(false);
        this.touchScoreOn = false;
      },
      onKill: (ev: KillEvent) => {
        this.hud.addKill(ev);
        if (ev.killer?.isPlayer) {
          const pts = ev.headshot ? 125 : 100;
          this.hud.popup(`+${pts} <b>${ev.headshot ? 'HEADSHOT ELIMINATION' : 'ELIMINATION'}</b>`, ev.headshot ? 'head' : '');
        }
        if (ev.victim.isPlayer) this.audio.duckMusic(0.9, 1.0);
      },
      onAssist: () => {
        this.hud.popup('+50 <b>ASSIST</b>', 'assist');
      },
      onLocalHit: (ev) => {
        this.hud.hitmarker(ev.head, ev.killed, ev.armor);
      },
      onPlayerDamaged: () => { /* vignette + direction arcs are read from match state each frame */ },
      onPlayerDied: () => { /* respawn overlay is state-driven */ },
      onPlayerRespawn: () => {
        this.hud.showBanner('REDEPLOYED', 1.1);
      },
      onStreak: (ev: StreakEvent) => this.onStreakEvent(ev),
      onFlashLocal: () => { /* overlay driven by match.playerBlindAlpha() */ },
    };
  }

  private onStreakEvent(ev: StreakEvent): void {
    if (!ev.actor.isPlayer) return;
    if (ev.kind === 'earned' && ev.ids?.length) {
      const names = ev.ids.map((id) => (id === 'uav' ? 'UAV' : 'SKYEYE')).join(' + ');
      this.hud.showBanner(`${names} READY — PRESS [X]`, 2.2);
    } else if (ev.kind === 'activated' && ev.id) {
      this.hud.showBanner(`${streakLabel(ev.id)} ONLINE`, 2.0);
      if (ev.id === 'skyeye') this.audio.play('skyeye_on');
      this.audio.duckMusic(0.8, 0.9);
    } else if (ev.kind === 'ended' && ev.id) {
      this.hud.showBanner(`${streakLabel(ev.id)} OFFLINE`, 1.3);
    }
  }

  private touchWanted(): boolean {
    return this.forceTouch || this.input.touchMode || this.isTouchDevice();
  }

  private isTouchDevice(): boolean {
    try {
      return window.matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints ?? 0) > 0 || 'ontouchstart' in window;
    } catch {
      return false;
    }
  }

  startMatch(opts: StartOptions = {}): void {
    this.onFirstGesture();
    if (this.match) {
      this.match.dispose();
      this.match = null;
    }
    this.effects.reset();
    this.input.clear();
    this.hud.resetMatch();
    this.ending = false;
    this.endTimer = 0;
    this.pendingWinner = null;
    this.touchScoreOn = false;
    const seed = opts.seed ?? this.seedBase + (this.matchCounter++) * 7919;
    const difficulty = opts.difficulty ?? this.settings.difficulty;
    const loadout = opts.loadout ?? this.loopStyleLoadout;
    this.match = new Match({
      world: this.world,
      effects: this.effects,
      audio: this.audio,
      input: this.input,
      viewmodel: this.viewmodel,
      settings: this.settings,
      hooks: this.makeHooks(),
      difficulty,
      loadout,
      seed,
      deploySec: opts.skipCountdown ? 0.2 : MATCH_CFG.deploySec,
      killsToWin: opts.killsToWin,
      durationSec: opts.durationSec,
    });
    this.state = 'playing';
    this.accumulator = 0;
    this.lastFrame = performance.now();
    this.viewmodel.setWeapon(loadout.primary);
    this.viewmodel.reset();
    this.input.enabled = true;
    this.hud.show(true);
    this.ui.hideAll();
    const touchWanted = this.touchWanted();
    document.body.classList.toggle('touch-mode', touchWanted);
    this.touch.setVisible(touchWanted);
    this.audio.startMusic('match');
    this.audio.startAmbience();
    this.audio.setTension(0.2);
    this.audio.play('deploy', { gain: 0.7 });
    if (!touchWanted) this.input.requestPointerLock();
  }

  onDeploy(): void {
    this.startMatch({});
  }

  onRematch(): void {
    this.startMatch({});
  }

  onQuit(): void {
    this.quitToTitle();
  }

  pause(): void {
    if (this.state !== 'playing' || !this.match) return;
    if (this.match.match.phase === 'ended') return;
    this.state = 'paused';
    this.input.enabled = false;
    this.input.clear();
    this.touch.setVisible(false);
    this.input.exitPointerLock();
    this.ui.refreshPause(this.match.match);
    this.ui.show('pause');
    this.audio.duckMusic(0.6, 0.8);
  }

  onResume(): void {
    this.resume();
  }

  resume(): void {
    if (this.state !== 'paused' || !this.match) return;
    this.state = 'playing';
    this.accumulator = 0;
    this.lastFrame = performance.now();
    this.ui.hideAll();
    this.input.enabled = true;
    this.input.clear();
    this.touch.setVisible(this.touchWanted());
    this.audio.resume();
    this.input.requestPointerLock();
  }

  quitToTitle(): void {
    if (this.match) {
      this.match.dispose();
      this.match = null;
    }
    this.ending = false;
    this.endTimer = 0;
    this.pendingWinner = null;
    this.effects.reset();
    this.state = 'menu';
    this.input.enabled = false;
    this.input.clear();
    this.input.exitPointerLock();
    this.hud.show(false);
    this.touch.setVisible(false);
    this.viewmodel.root.visible = false;
    document.body.classList.remove('touch-mode');
    this.ui.refreshTitle();
    this.ui.show('title');
    this.camera.fov = 48;
    this.camera.updateProjectionMatrix();
    this.audio.startMusic('menu');
    this.audio.setTension(0);
    this.audio.stopAmbience();
  }

  private showResult(): void {
    if (!this.match) return;
    this.state = 'result';
    this.input.enabled = false;
    this.input.clear();
    this.touch.setVisible(false);
    this.hud.show(false);
    this.ui.refreshResult(this.match.match, 0);
    this.ui.show('result');
    const w = this.match.match.winner;
    this.audio.play(w === 0 ? 'victory' : 'defeat', { gain: 0.9 });
    this.audio.duckMusic(1, 1.6);
  }

  // ---------------- main loop ----------------

  private frame = (t: number): void => {
    requestAnimationFrame(this.frame);
    const dtRaw = (t - this.lastFrame) / 1000;
    this.lastFrame = t;
    const dtReal = clamp(Number.isFinite(dtRaw) ? dtRaw : 0, 0, MAX_FRAME_DT);
    this.perfFrames++;
    this.perfTime += dtReal;
    if (this.perfTime >= 0.5) {
      const fps = this.perfFrames / this.perfTime;
      const info = this.renderer.info.render;
      this.perfText = `${fps.toFixed(0)} FPS · ${(this.perfTime * 1000 / this.perfFrames).toFixed(1)} ms\n`
        + `${info.calls} calls · ${(info.triangles / 1000).toFixed(1)}k tris\n`
        + `${this.settings.quality.toUpperCase()} · ${this.state}${this.match ? ` · ${this.match.match.phase}` : ''}`;
      this.perfFrames = 0;
      this.perfTime = 0;
    }
    this.update(dtReal, t);
    this.render(dtReal, t);
  };

  private update(dtReal: number, t: number): void {
    this.audio.update(dtReal);
    const match = this.match;
    if (!match) return;

    if (this.state === 'playing') {
      // Pause requests arrive as edge actions; consume before the sim does.
      if (this.input.pressed.has('pause')) {
        this.input.pressed.delete('pause');
        if (!this.ending) {
          this.pause();
          return;
        }
      }
    }

    if (this.state === 'playing' && !this.ending) {
      this.accumulator += dtReal;
      let steps = 0;
      while (this.accumulator >= SIM_DT && steps < MAX_STEPS_PER_FRAME) {
        match.step(SIM_DT);
        this.accumulator -= SIM_DT;
        steps++;
        if (this.ending) break;
      }
      if (steps >= MAX_STEPS_PER_FRAME) this.accumulator = 0;
      // Tension layer follows score closeness and clock pressure
      if (t - this.tensionAt > 400) {
        this.tensionAt = t;
        const m = match.match;
        const total = Math.max(1, m.scores[0] + m.scores[1]);
        const closeness = 1 - Math.abs(m.scores[0] - m.scores[1]) / total;
        const pressure = 1 - clamp(m.timeLeft / m.durationSec, 0, 1);
        this.audio.setTension(clamp(0.25 + closeness * 0.45 + pressure * 0.3, 0, 1));
      }
      if (this.match && this.match.player.streak.queue.length > 0) {
        this.touch.setStreakReady(this.match.player.streak.canActivate(), this.match.player.streak.queue.length);
      } else {
        this.touch.setStreakReady(false, 0);
      }
    }

    if (this.ending && this.state === 'playing') {
      // Let the final moments play out, then show the result screen (only once).
      this.accumulator += dtReal;
      let steps = 0;
      while (this.accumulator >= SIM_DT && steps < MAX_STEPS_PER_FRAME) {
        match.step(SIM_DT);
        this.accumulator -= SIM_DT;
        steps++;
      }
      this.endTimer -= dtReal;
      if (this.endTimer <= 0) this.showResult();
    }
  }

  private render(dtReal: number, t: number): void {
    const cam = this.camera;
    const match = this.match;
    const vt = t * 0.001;
    if (match && this.state !== 'menu') {
      const alpha = this.state === 'playing' ? clamp(this.accumulator / SIM_DT, 0, 1) : 1;
      match.syncVisual(dtReal, alpha, vt, cam);
      const p = match.player;
      this.effects.update(dtReal);
      this.world.update(dtReal, cam.position);
      this.audio.setListener(cam.position, p.yaw);
      if (this.state === 'playing') {
        const kb = this.keybinds;
        const sbOpen = (this.input.keys.has(kb.scoreboard) || this.touchScoreOn) && !this.ending;
        const perf = this.settings.showFps || this.debugEnabled ? this.perfText : null;
        this.hud.update(match, dtReal, sbOpen, perf, t);
      }
    } else {
      // Title / menu cinematic orbit
      this.menuAngle += dtReal * 0.055;
      const r = 25.5 + Math.sin(this.menuAngle * 0.7) * 2.5;
      cam.position.set(Math.cos(this.menuAngle) * r, 8.4 + Math.sin(this.menuAngle * 0.5) * 1.2, Math.sin(this.menuAngle) * r * 0.84);
      cam.lookAt(0, 1.7, 0);
      if (Math.abs(cam.fov - 48) > 0.01) {
        cam.fov = 48;
        cam.updateProjectionMatrix();
      }
      this.world.update(dtReal, cam.position);
      this.effects.update(0);
      this.audio.setListener(cam.position, 0);
    }

    this.renderer.info.reset();
    if (this.useBloom && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.world.scene, cam);
    }
    this.frames++;
    void this.pendingWinner;
    void this.lastQuality;
    void DEFAULT_KEYBINDS;
    void formatTime;
    void WEAPONS;
  }

  // ---------------- debug API ----------------

  debugStart(opts: StartOptions): unknown {
    this.startMatch(opts);
    return this.getState();
  }

  debugTeleport(x: number, z: number, layer: 0 | 1 = 0): boolean {
    if (!this.match) return false;
    this.match.debugTeleport(x, z, layer);
    return true;
  }

  debugDamage(target: number | 'player', amount: number, opts: { head?: boolean; killer?: number } = {}): boolean {
    if (!this.match) return false;
    this.match.debugDamage(target, amount, opts);
    return true;
  }

  debugScore(team: Team, kills: number): void {
    this.match?.debugScore(team, kills);
  }

  debugFinish(): boolean {
    if (!this.match) return false;
    this.match.debugFinish();
    return true;
  }

  /** Debug/test helper: synchronously advance the simulation by `seconds` of game time. */
  debugTick(seconds: number): Record<string, unknown> {
    const t0 = performance.now();
    if (!this.match) {
      // Menu: still render one frame so a canvas read-back captures the orbit camera.
      this.update(1 / 60, t0 + seconds * 1000);
      this.render(1 / 60, t0 + seconds * 1000);
      return this.getState();
    }
    const steps = Math.max(1, Math.min(60 * 240, Math.floor(seconds * 60)));
    for (let i = 0; i < steps; i++) {
      this.update(SIM_DT, t0 + i * 16.6);
      if (this.state !== 'playing') break;
    }
    this.render(1 / 60, t0 + steps * 16.6);
    return this.getState();
  }

  setSeed(seed: number): void {
    this.seedBase = Math.floor(seed) >>> 0;
    this.matchCounter = 0;
  }

  getSeed(): number {
    return this.seedBase;
  }

  getState(): Record<string, unknown> {
    const m = this.match;
    const info = this.renderer ? this.renderer.info.render : { calls: 0, triangles: 0 };
    const base: Record<string, unknown> = {
      ready: true,
      state: this.state,
      debug: this.debugEnabled,
      quality: this.settings.quality,
      touchMode: this.touchWanted(),
      pointerLocked: this.input.pointerLocked,
      dragMode: this.input.dragMode,
      fps: this.perfText ? parseFloat(this.perfText) : null,
      drawCalls: info.calls,
      triangles: info.triangles,
      frames: this.frames,
    };
    if (!m) return { ...base, matchPhase: 'none' };
    const p = m.player;
    const def = WEAPONS[p.weapon];
    return {
      ...base,
      matchPhase: m.match.phase,
      winner: m.match.winner,
      scores: [m.match.scores[0], m.match.scores[1]],
      killsToWin: m.match.killsToWin,
      timeLeft: m.match.timeLeft,
      countdown: m.match.countdown,
      simTime: m.now,
      hitstop: m.hitstopT,
      ending: this.ending,
      player: {
        x: p.x, y: p.y, z: p.z, layer: p.y > 2.4 ? 1 : 0, yaw: p.yaw, pitch: p.pitch,
        hp: p.hp, alive: p.alive, grounded: p.grounded, crouch: p.crouch, sprinting: p.sprinting, ads: p.adsT > 0.5,
        weapon: p.weapon, weaponName: def.name, mag: p.mag, reserve: p.reserve, reloading: p.reloading,
        frags: p.frags, flashes: p.flashes, altWeapon: p.altWeapon,
        kills: p.kills, deaths: p.deaths, assists: p.assists,
        protected: m.now < p.protectedUntil,
        respawnIn: p.alive ? 0 : Math.max(0, p.respawnAt - m.now),
        blind: m.playerBlindAlpha(),
        streak: {
          points: p.streak.points,
          progressUav: p.streak.progressTo('uav'),
          progressSkyeye: p.streak.progressTo('skyeye'),
          queue: [...p.streak.queue],
          active: p.streak.active ? { id: p.streak.active.id, remaining: Math.max(0, p.streak.active.endsAt - m.now) } : null,
          revealUntil: p.streak.revealUntil,
        },
      },
      bots: m.actors.filter((a) => !a.isPlayer).map((b) => ({
        id: b.id, name: b.name, team: b.team, alive: b.alive, hp: b.hp,
        x: b.x, y: b.y, z: b.z, layer: b.y > 2.4 ? 1 : 0,
        state: b.bot?.state ?? 'none', role: b.bot?.role ?? 'none',
        targetId: b.bot?.targetId ?? null, pathLen: b.bot?.path?.length ?? 0,
        kills: b.kills, deaths: b.deaths, blocked: m.now < (b.bot?.blindUntil ?? 0),
      })),
      combatants: m.match.combatants.map((c) => ({ ...c })),
      board: [m.match.board(0).map((c) => ({ ...c })), m.match.board(1).map((c) => ({ ...c }))],
      recentKills: m.match.recentKills.map((k) => ({ ...k })),
      actorsWithViews: m.actors.filter((a) => a.view).length,
      pendingShots: m.actors.reduce((s, a) => s + a.mag, 0),
      damageDirs: m.damageDirs.length,
    };
  }
}
