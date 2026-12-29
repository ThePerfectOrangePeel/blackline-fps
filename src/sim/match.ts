// Team Deathmatch rules + scoreboard (pure, deterministic).

import { MATCH_CFG, type Team } from '../config';

export type MatchPhase = 'deploy' | 'playing' | 'ended';

export interface Combatant {
  id: number;
  name: string;
  team: Team;
  isPlayer: boolean;
  kills: number;
  deaths: number;
  assists: number;
  score: number;
}

export interface KillRecord {
  killerId: number | null;
  killerName: string;
  victimId: number;
  victimName: string;
  killerTeam: Team | null;
  victimTeam: Team;
  headshot: boolean;
  weapon: string;
  time: number;
}

export interface MatchTick {
  started: boolean;
  ended: Team | null;
}

export interface MatchOptions {
  killsToWin: number;
  durationSec: number;
  deploySec: number;
}

export class TdmMatch {
  readonly killsToWin: number;
  readonly durationSec: number;
  readonly opts: MatchOptions;
  phase: MatchPhase = 'deploy';
  countdown: number;
  timeLeft: number;
  elapsed = 0;
  scores: [number, number] = [0, 0];
  winner: Team | null = null;
  combatants: Combatant[] = [];
  recentKills: KillRecord[] = [];

  constructor(opts: Partial<MatchOptions> = {}) {
    this.opts = {
      killsToWin: opts.killsToWin ?? MATCH_CFG.killsToWin,
      durationSec: opts.durationSec ?? MATCH_CFG.durationSec,
      deploySec: opts.deploySec ?? MATCH_CFG.deploySec,
    };
    this.killsToWin = this.opts.killsToWin;
    this.durationSec = this.opts.durationSec;
    this.countdown = this.opts.deploySec;
    this.timeLeft = this.opts.durationSec;
  }

  addCombatant(c: Omit<Combatant, 'kills' | 'deaths' | 'assists' | 'score'>): Combatant {
    const full: Combatant = { ...c, kills: 0, deaths: 0, assists: 0, score: 0 };
    this.combatants.push(full);
    return full;
  }

  byId(id: number): Combatant | undefined {
    return this.combatants.find((c) => c.id === id);
  }

  tick(dt: number): MatchTick {
    const ev: MatchTick = { started: false, ended: null };
    if (this.phase === 'deploy') {
      this.countdown -= dt;
      if (this.countdown <= 0) {
        this.countdown = 0;
        this.phase = 'playing';
        ev.started = true;
      }
      return ev;
    }
    if (this.phase === 'playing') {
      this.elapsed += dt;
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.finish(this.scores[0] === this.scores[1] ? null : this.scores[0] > this.scores[1] ? 0 : 1);
        ev.ended = this.winner;
      }
    }
    return ev;
  }

  private finish(winner: Team | null): void {
    this.phase = 'ended';
    this.winner = winner;
  }

  /** Register a kill. Returns the killing team when it ends the match, else null. */
  recordKill(killerId: number | null, victimId: number, headshot: boolean, weapon: string): Team | null {
    const victim = this.byId(victimId);
    if (!victim || this.phase === 'ended') return null;
    victim.deaths++;
    const killer = killerId === null ? undefined : this.byId(killerId);
    let killerTeam: Team | null = null;
    if (killer && killer.team !== victim.team) {
      killer.kills++;
      killer.score += 100 + (headshot ? 25 : 0);
      killerTeam = killer.team;
      this.scores[killer.team]++;
      this.recentKills.push({
        killerId: killer.id,
        killerName: killer.name,
        victimId: victim.id,
        victimName: victim.name,
        killerTeam,
        victimTeam: victim.team,
        headshot,
        weapon,
        time: this.elapsed,
      });
      if (this.recentKills.length > 6) this.recentKills.shift();
      if (this.scores[killer.team] >= this.killsToWin) {
        this.finish(killer.team);
        return killer.team;
      }
    }
    return null;
  }

  recordAssist(assistantId: number): void {
    const c = this.byId(assistantId);
    if (!c) return;
    c.assists++;
    c.score += 50;
  }

  /** Sorted scoreboard for one team. */
  board(team: Team): Combatant[] {
    return this.combatants
      .filter((c) => c.team === team)
      .slice()
      .sort((a, b) => b.score - a.score || b.kills - a.kills);
  }
}
