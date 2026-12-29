// Procedural Web Audio engine: pooled voices, shared reverb IR, equal-power spatial panning,
// layered gunfire, foley, ambience, tension drone and a small procedural music sequencer.

import { AUDIO_CFG } from '../config';
import { clamp, type V3 } from '../util';

export type SoundName =
  | 'ar' | 'smg' | 'pistol' | 'dry' | 'reload' | 'hit' | 'headshot' | 'kill' | 'hit_armor'
  | 'step' | 'jump' | 'land' | 'uav_ready' | 'uav_beep' | 'skyeye_on' | 'streak_end'
  | 'explosion' | 'flash_pop' | 'pin' | 'bounce' | 'ui' | 'ui_confirm' | 'deploy'
  | 'victory' | 'defeat' | 'hurt' | 'swap';

export interface SoundOpts {
  pos?: V3;
  gain?: number;
  rate?: number;
  important?: boolean;
}

const GUN: Record<'ar' | 'smg' | 'pistol', { body: number; thump: number; dur: number; tail: number; band: number }> = {
  ar: { body: 880, thump: 128, dur: 0.085, tail: 0.32, band: 1050 },
  smg: { body: 1220, thump: 160, dur: 0.06, tail: 0.22, band: 1500 },
  pistol: { body: 760, thump: 110, dur: 0.075, tail: 0.28, band: 900 },
};

function midi(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private revIn: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private voices = 0;
  private listener: V3 = { x: 0, y: 1.6, z: 0 };
  private listenerYaw = 0;
  private volumes = { master: 0.8, music: 0.5, sfx: 0.85 };
  private musicDuck = 0;
  private musicMode: 'off' | 'menu' | 'match' = 'off';
  private musicTimer: number | null = null;
  private nextNote = 0;
  private step = 0;
  private ambienceNodes: AudioNode[] | null = null;
  private ambienceGain: GainNode | null = null;
  private tensionOsc: OscillatorNode | null = null;
  private tensionGain: GainNode | null = null;
  private tensionTarget = 0;

  get ready(): boolean {
    return this.ctx !== null && this.ctx.state === 'running';
  }

  init(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    try {
      const Ctor: typeof AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      this.ctx = ctx;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 22;
      comp.ratio.value = 5;
      comp.attack.value = 0.004;
      comp.release.value = 0.18;
      comp.connect(ctx.destination);
      const master = ctx.createGain();
      master.gain.value = this.volumes.master;
      master.connect(comp);
      this.master = master;

      const sfx = ctx.createGain();
      sfx.gain.value = this.volumes.sfx;
      sfx.connect(master);
      this.sfxBus = sfx;

      const music = ctx.createGain();
      music.gain.value = this.volumes.music;
      music.connect(master);
      this.musicBus = music;

      // Shared reverb impulse response (1.9s decaying filtered noise)
      const irLen = Math.floor(ctx.sampleRate * 1.9);
      const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < irLen; i++) {
          const t = i / irLen;
          const n = Math.random() * 2 - 1;
          lp = lp * 0.62 + n * 0.38;
          d[i] = lp * Math.pow(1 - t, 2.6) * (t < 0.015 ? t / 0.015 : 1);
        }
      }
      const conv = ctx.createConvolver();
      conv.buffer = ir;
      const revIn = ctx.createGain();
      revIn.gain.value = 0.55;
      const revOut = ctx.createGain();
      revOut.gain.value = 0.5;
      revIn.connect(conv);
      conv.connect(revOut);
      revOut.connect(master);
      this.revIn = revIn;

      // Shared noise buffer (2s white noise)
      const nLen = Math.floor(ctx.sampleRate * 2);
      const nb = ctx.createBuffer(1, nLen, ctx.sampleRate);
      const nd = nb.getChannelData(0);
      for (let i = 0; i < nLen; i++) nd[i] = Math.random() * 2 - 1;
      this.noise = nb;

      if (ctx.state === 'suspended') void ctx.resume();
    } catch {
      this.ctx = null;
    }
  }

  setVolumes(v: { master: number; music: number; sfx: number }): void {
    this.volumes = { ...v };
    if (!this.ctx) return;
    this.master!.gain.value = v.master;
    this.sfxBus!.gain.value = v.sfx;
    this.applyMusicGain();
  }

  setListener(pos: V3, yaw: number): void {
    this.listener = { x: pos.x, y: pos.y, z: pos.z };
    this.listenerYaw = yaw;
  }

  private spatial(pos: V3): { gain: number; pan: number } {
    const dx = pos.x - this.listener.x;
    const dy = pos.y - this.listener.y;
    const dz = pos.z - this.listener.z;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist > 65) return { gain: 0, pan: 0 };
    const rx = Math.cos(this.listenerYaw);
    const rz = -Math.sin(this.listenerYaw);
    const pan = dist > 0.01 ? clamp((dx * rx + dz * rz) / dist, -1, 1) * 0.82 : 0;
    const gain = 1 / (1 + Math.max(0, dist - 2.5) * 0.085);
    return { gain, pan };
  }

  private reserveVoice(important = false): boolean {
    if (!this.ctx) return false;
    if (!important && this.voices >= AUDIO_CFG.maxVoices) return false;
    this.voices++;
    window.setTimeout(() => { this.voices = Math.max(0, this.voices - 1); }, 260);
    return true;
  }

  private out(opts: SoundOpts, reverb = 0): { node: AudioNode; gain: number } | null {
    const ctx = this.ctx;
    if (!ctx || !this.sfxBus) return null;
    let gain = opts.gain ?? 1;
    let pan = 0;
    if (opts.pos) {
      const s = this.spatial(opts.pos);
      gain *= s.gain;
      pan = s.pan;
    }
    if (gain <= 0.001) return null;
    const g = ctx.createGain();
    g.gain.value = gain;
    let tail: AudioNode = g;
    if (pan !== 0) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      g.connect(p);
      tail = p;
    }
    tail.connect(this.sfxBus);
    if (reverb > 0 && this.revIn) {
      const send = ctx.createGain();
      send.gain.value = reverb * gain;
      g.connect(send);
      send.connect(this.revIn);
    }
    return { node: g, gain: 1 };
  }

  private noiseSource(t: number, dur: number, rate = 1): AudioBufferSourceNode {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise!;
    src.loop = true;
    src.playbackRate.value = rate;
    src.start(t, Math.random() * 1.5, dur + 0.05);
    return src;
  }

  private envelope(g: GainNode, t: number, attack: number, peak: number, decay: number, sustain = 0): void {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustain || 0.0001), t + attack + decay);
  }

  private burst(
    t: number, dur: number, type: BiquadFilterType, freq: number, q: number, peak: number,
    dest: AudioNode, rate = 1, endFreq?: number,
  ): void {
    const ctx = this.ctx!;
    const src = this.noiseSource(t, dur, rate);
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (endFreq) f.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    this.envelope(g, t, 0.003, peak, dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
  }

  private tone(
    t: number, type: OscillatorType, f0: number, f1: number, dur: number, peak: number, dest: AudioNode, attack = 0.003,
  ): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    this.envelope(g, t, attack, peak, dur);
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  play(name: SoundName, opts: SoundOpts = {}): void {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const important = opts.important ?? ['hit', 'headshot', 'kill', 'ui', 'ui_confirm', 'uav_ready', 'uav_beep', 'skyeye_on', 'dry'].includes(name);
    if (!this.reserveVoice(important)) return;
    const t = ctx.currentTime + 0.004;
    const rate = opts.rate ?? 1;
    try {
      switch (name) {
        case 'ar':
        case 'smg':
        case 'pistol': {
          const d = GUN[name];
          const o = this.out(opts, 0.35);
          if (!o) return;
          const dest = o.node;
          this.burst(t, 0.018, 'highpass', 2600, 0.7, 0.9, dest, rate); // transient crack
          this.burst(t, d.dur, 'bandpass', d.band, 0.8, 1.0, dest, rate, d.band * 0.4); // body
          this.tone(t, 'sine', d.thump * 1.6, d.thump * 0.55, 0.1, 0.95, dest, 0.002); // low thump
          this.burst(t + 0.01, d.tail, 'lowpass', 820, 0.5, 0.26, dest, rate, 200); // tail
          break;
        }
        case 'dry': {
          const o = this.out(opts);
          if (o) { this.burst(t, 0.025, 'highpass', 3200, 1, 0.4, o.node); this.tone(t, 'square', 900, 600, 0.02, 0.12, o.node); }
          break;
        }
        case 'swap': {
          const o = this.out(opts);
          if (o) { this.burst(t, 0.05, 'bandpass', 1600, 1.2, 0.3, o.node); this.burst(t + 0.09, 0.05, 'bandpass', 1100, 1.2, 0.35, o.node); }
          break;
        }
        case 'reload': {
          const o = this.out(opts, 0.1);
          if (!o) return;
          const d = o.node;
          this.burst(t + 0.05, 0.05, 'bandpass', 2200, 1.2, 0.5, d); // mag release
          this.tone(t + 0.07, 'square', 320, 200, 0.03, 0.15, d);
          this.burst(t + 0.26, 0.08, 'bandpass', 900, 1.0, 0.55, d, 0.8); // mag out
          this.burst(t + 0.52, 0.07, 'bandpass', 1300, 1.3, 0.6, d, 1.1); // mag in
          this.tone(t + 0.54, 'square', 180, 120, 0.04, 0.22, d);
          this.burst(t + 0.74, 0.05, 'highpass', 2600, 1, 0.5, d); // bolt
          this.burst(t + 0.82, 0.05, 'highpass', 3000, 1, 0.45, d);
          break;
        }
        case 'hit':
          { const o = this.out(opts); if (o) { this.tone(t, 'square', 1500, 1180, 0.035, 0.32, o.node); this.burst(t, 0.02, 'highpass', 3400, 1, 0.25, o.node); } }
          break;
        case 'hit_armor':
          { const o = this.out(opts); if (o) this.tone(t, 'triangle', 720, 520, 0.04, 0.3, o.node); }
          break;
        case 'headshot':
          { const o = this.out(opts); if (o) { this.tone(t, 'triangle', 2350, 2200, 0.07, 0.4, o.node); this.tone(t + 0.03, 'sine', 3100, 3000, 0.08, 0.25, o.node); } }
          break;
        case 'kill':
          { const o = this.out(opts); if (o) { this.tone(t, 'triangle', 780, 780, 0.07, 0.42, o.node); this.tone(t + 0.07, 'triangle', 1170, 1170, 0.12, 0.42, o.node); } }
          break;
        case 'step': {
          const o = this.out(opts);
          if (o) { this.burst(t, 0.06, 'lowpass', 340, 0.7, 0.55, o.node, rate); this.burst(t, 0.025, 'bandpass', 1300, 1, 0.12, o.node); }
          break;
        }
        case 'jump': {
          const o = this.out(opts);
          if (o) this.burst(t, 0.07, 'lowpass', 420, 0.7, 0.4, o.node);
          break;
        }
        case 'land': {
          const o = this.out(opts);
          if (o) { this.burst(t, 0.12, 'lowpass', 260, 0.7, 0.7, o.node); this.tone(t, 'sine', 95, 55, 0.1, 0.5, o.node); }
          break;
        }
        case 'hurt': {
          const o = this.out(opts);
          if (o) { this.burst(t, 0.08, 'lowpass', 500, 0.8, 0.6, o.node); this.tone(t, 'sine', 140, 80, 0.09, 0.35, o.node); }
          break;
        }
        case 'uav_ready': {
          const o = this.out(opts, 0.2);
          if (o) { this.tone(t, 'triangle', 660, 660, 0.09, 0.35, o.node); this.tone(t + 0.1, 'triangle', 990, 990, 0.16, 0.35, o.node); }
          break;
        }
        case 'uav_beep': {
          const o = this.out(opts, 0.1);
          if (o) { this.tone(t, 'sine', 1180, 1180, 0.09, 0.32, o.node); this.tone(t + 0.14, 'sine', 1180, 1180, 0.09, 0.26, o.node); }
          break;
        }
        case 'skyeye_on': {
          const o = this.out(opts, 0.25);
          if (o) { this.tone(t, 'sawtooth', 220, 880, 0.5, 0.18, o.node, 0.05); this.tone(t + 0.5, 'triangle', 1320, 1320, 0.2, 0.3, o.node); }
          break;
        }
        case 'streak_end': {
          const o = this.out(opts, 0.15);
          if (o) this.tone(t, 'triangle', 880, 440, 0.22, 0.22, o.node);
          break;
        }
        case 'explosion': {
          const o = this.out(opts, 0.8);
          if (!o) return;
          const d = o.node;
          this.tone(t, 'sine', 90, 32, 0.55, 1.0, d, 0.004);
          this.burst(t, 0.5, 'lowpass', 1400, 0.6, 1.0, d, 0.7, 120);
          this.burst(t, 0.09, 'highpass', 1800, 0.7, 0.7, d);
          break;
        }
        case 'flash_pop': {
          const o = this.out(opts, 0.5);
          if (!o) return;
          const d = o.node;
          this.burst(t, 0.06, 'highpass', 1400, 0.7, 1.0, d);
          this.tone(t, 'sine', 95, 40, 0.2, 0.8, d);
          this.tone(t + 0.03, 'sine', 3600, 2400, 1.1, 0.12, d, 0.05);
          break;
        }
        case 'pin': {
          const o = this.out(opts);
          if (o) { this.burst(t, 0.08, 'bandpass', 1800, 2, 0.25, o.node, 1.4); this.tone(t, 'sine', 500, 900, 0.12, 0.08, o.node); }
          break;
        }
        case 'bounce': {
          const o = this.out(opts);
          if (o) { this.tone(t, 'square', 420, 300, 0.035, 0.2, o.node); this.burst(t, 0.03, 'bandpass', 1700, 1.5, 0.2, o.node); }
          break;
        }
        case 'ui': {
          const o = this.out(opts);
          if (o) this.tone(t, 'triangle', 720, 660, 0.045, 0.2, o.node);
          break;
        }
        case 'ui_confirm': {
          const o = this.out(opts);
          if (o) { this.tone(t, 'triangle', 520, 520, 0.06, 0.24, o.node); this.tone(t + 0.07, 'triangle', 780, 780, 0.1, 0.24, o.node); }
          break;
        }
        case 'deploy': {
          const o = this.out(opts, 0.5);
          if (!o) return;
          const d = o.node;
          this.tone(t, 'sawtooth', 73, 73, 1.1, 0.22, d, 0.08);
          this.tone(t, 'sawtooth', 110, 110, 1.1, 0.14, d, 0.1);
          this.tone(t + 0.15, 'sine', 440, 880, 0.5, 0.12, d, 0.05);
          break;
        }
        case 'victory':
        case 'defeat': {
          const o = this.out(opts, 0.6);
          if (!o) return;
          const d = o.node;
          const notes = name === 'victory' ? [50, 57, 62, 66, 69] : [57, 53, 50, 45];
          notes.forEach((m, i) => {
            this.tone(t + i * 0.16, 'triangle', midi(m), midi(m), 0.3, 0.26, d, 0.02);
            this.tone(t + i * 0.16, 'sawtooth', midi(m - 12), midi(m - 12), 0.36, 0.1, d, 0.03);
          });
          break;
        }
      }
    } catch {
      // audio failure never breaks gameplay
    }
  }

  // ---------- Ambience, tension, music ----------

  startAmbience(): void {
    const ctx = this.ctx;
    if (!ctx || this.ambienceNodes) return;
    const g = ctx.createGain();
    g.gain.value = 0.0;
    g.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 2);
    g.connect(this.sfxBus!);
    const src = ctx.createBufferSource();
    src.buffer = this.noise!;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 380;
    lp.Q.value = 0.4;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.09;
    lfo.connect(lfoGain);
    lfoGain.connect(g.gain);
    const hiss = ctx.createBufferSource();
    hiss.buffer = this.noise!;
    hiss.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 3200;
    const hg = ctx.createGain();
    hg.gain.value = 0.028;
    src.connect(lp);
    lp.connect(g);
    hiss.connect(hp);
    hp.connect(hg);
    hg.connect(this.sfxBus!);
    src.start();
    hiss.start();
    lfo.start();
    this.ambienceNodes = [src, hiss, lfo, lp, hp, hg, g];
    this.ambienceGain = g;
  }

  stopAmbience(): void {
    if (!this.ambienceNodes) return;
    try {
      for (const n of this.ambienceNodes) {
        if (n instanceof AudioBufferSourceNode || n instanceof OscillatorNode) { try { n.stop(); } catch { /* already stopped */ } }
      }
    } catch { /* noop */ }
    this.ambienceNodes = null;
    this.ambienceGain = null;
  }

  setTension(v: number): void {
    this.tensionTarget = clamp(v, 0, 1);
    const ctx = this.ctx;
    if (!ctx || !this.sfxBus) return;
    if (!this.tensionOsc) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = 55;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 170;
      const g = ctx.createGain();
      g.gain.value = 0;
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.sfxBus);
      osc.start();
      this.tensionOsc = osc;
      this.tensionGain = g;
    }
    if (this.tensionGain) {
      this.tensionGain.gain.setTargetAtTime(0.025 + this.tensionTarget * 0.075, ctx.currentTime, 0.4);
    }
  }

  stopTension(): void {
    if (this.tensionOsc) {
      try { this.tensionOsc.stop(); } catch { /* noop */ }
      this.tensionOsc = null;
      this.tensionGain = null;
    }
  }

  duckMusic(amount = 1, time = 0.5): void {
    this.musicDuck = Math.max(this.musicDuck, amount * time);
  }

  private applyMusicGain(): void {
    if (!this.musicBus || !this.ctx) return;
    const duckFactor = 1 - 0.6 * clamp(this.musicDuck / 0.5, 0, 1);
    this.musicBus.gain.setTargetAtTime(this.volumes.music * duckFactor * 0.9, this.ctx.currentTime, 0.05);
  }

  startMusic(mode: 'menu' | 'match' | 'off'): void {
    this.musicMode = mode;
    const ctx = this.ctx;
    if (!ctx || !this.musicBus) return;
    if (mode === 'off') {
      this.stopMusic();
      return;
    }
    this.step = 0;
    this.nextNote = ctx.currentTime + 0.1;
    if (this.musicTimer === null) {
      this.musicTimer = window.setInterval(() => this.scheduleMusic(), 70);
    }
  }

  stopMusic(): void {
    this.musicMode = 'off';
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private scheduleMusic(): void {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !this.musicBus) return;
    const stepDur = this.musicMode === 'match' ? 0.125 : 0.2;
    let guard = 0;
    while (this.nextNote < ctx.currentTime + 0.22 && guard++ < 8) {
      this.scheduleStep(this.nextNote, this.step, stepDur);
      this.nextNote += stepDur;
      this.step = (this.step + 1) % 32;
    }
  }

  private scheduleStep(t: number, step: number, stepDur: number): void {
    const bus = this.musicBus!;
    const match = this.musicMode === 'match';
    // Bass: D minor ostinato
    const bassPattern = match
      ? [38, 38, 41, 38, 36, 38, 43, 41, 38, 38, 41, 45, 43, 41, 38, 36]
      : [38, 0, 0, 0, 41, 0, 0, 0, 36, 0, 0, 0, 43, 0, 0, 0];
    const bn = bassPattern[step % 16];
    if (bn > 0) {
      const o = this.ctx!.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = midi(bn);
      const f = this.ctx!.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(match ? 420 : 260, t);
      f.frequency.exponentialRampToValueAtTime(120, t + stepDur * 0.9);
      const g = this.ctx!.createGain();
      this.envelope(g, t, 0.01, match ? 0.3 : 0.22, stepDur * 1.6);
      o.connect(f); f.connect(g); g.connect(bus);
      o.start(t); o.stop(t + stepDur * 2);
    }
    // Pad tones (every 8 steps)
    if (step % 8 === 0) {
      const chord = match ? [50, 57, 63] : [50, 57, 62, 65];
      for (const m of chord) {
        const o = this.ctx!.createOscillator();
        o.type = 'triangle';
        o.frequency.value = midi(m);
        o.detune.value = (Math.random() - 0.5) * 10;
        const g = this.ctx!.createGain();
        this.envelope(g, t, stepDur * 1.4, 0.055, stepDur * 6);
        o.connect(g); g.connect(bus);
        o.start(t); o.stop(t + stepDur * 8);
      }
    }
    // Drums for match
    if (match) {
      if (step % 4 === 0) {
        this.tone(t, 'sine', 130, 42, 0.16, 0.55, bus, 0.002);
      }
      if (step % 8 === 4) {
        this.burst(t, 0.1, 'bandpass', 1900, 0.9, 0.26, bus);
        this.tone(t, 'sine', 190, 120, 0.08, 0.2, bus);
      }
      if (step % 2 === 0) {
        this.burst(t, 0.025, 'highpass', 7200, 0.8, 0.07, bus, 1.1);
      }
      if (step % 16 === 12) {
        this.tone(t, 'triangle', midi(74), midi(74), 0.18, 0.09, bus, 0.01);
      }
    } else if (step % 16 === 0) {
      this.tone(t, 'sine', 70, 40, 0.5, 0.22, bus, 0.01);
    }
  }

  update(dt: number): void {
    if (this.musicDuck > 0) {
      this.musicDuck = Math.max(0, this.musicDuck - dt);
      this.applyMusicGain();
    }
  }

  suspend(): void {
    if (this.ctx && this.ctx.state === 'running') void this.ctx.suspend();
  }

  resume(): void {
    if (this.ctx && this.ctx.state === 'suspended') void this.ctx.resume();
  }
}
