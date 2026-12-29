import { describe, expect, it } from 'vitest';
import { TdmMatch } from '../../src/sim/match';

function makeMatch(opts = {}) {
  const m = new TdmMatch(opts);
  for (let i = 0; i < 4; i++) m.addCombatant({ id: i, name: `N${i}`, team: 0, isPlayer: i === 0 });
  for (let i = 0; i < 4; i++) m.addCombatant({ id: 4 + i, name: `E${i}`, team: 1, isPlayer: false });
  return m;
}

describe('TDM rules', () => {
  it('runs the deploy countdown before play starts', () => {
    const m = makeMatch({ deploySec: 3 });
    expect(m.phase).toBe('deploy');
    expect(m.tick(1).started).toBe(false);
    expect(m.tick(1).started).toBe(false);
    const ev = m.tick(1.1);
    expect(ev.started).toBe(true);
    expect(m.phase).toBe('playing');
    expect(m.timeLeft).toBeCloseTo(480, 5);
  });

  it('awards kills, scores, headshots and ends at the kill cap', () => {
    const m = makeMatch({ deploySec: 0, killsToWin: 3 });
    m.tick(0.01);
    expect(m.recordKill(0, 4, false, 'VK-7 CARBINE')).toBeNull();
    expect(m.recordKill(0, 5, true, 'VK-7 CARBINE')).toBeNull();
    expect(m.scores).toEqual([2, 0]);
    expect(m.byId(0)?.kills).toBe(2);
    expect(m.byId(0)?.score).toBe(225);
    expect(m.byId(4)?.deaths).toBe(1);
    const winner = m.recordKill(1, 6, false, 'P-9 WASP');
    expect(winner).toBe(0);
    expect(m.phase).toBe('ended');
    expect(m.winner).toBe(0);
  });

  it('ignores team kills for score and records assists', () => {
    const m = makeMatch({ deploySec: 0 });
    m.tick(0.01);
    m.recordKill(0, 1, false, 'friendly fire');
    expect(m.scores).toEqual([0, 0]);
    expect(m.byId(0)?.kills).toBe(0);
    m.recordAssist(2);
    expect(m.byId(2)?.assists).toBe(1);
    expect(m.byId(2)?.score).toBe(50);
  });

  it('ends on the match timer with the higher score winning (draw when tied)', () => {
    const m = makeMatch({ deploySec: 0, durationSec: 2 });
    m.tick(0.01);
    m.recordKill(0, 4, false, 'x');
    m.tick(1.5);
    expect(m.phase).toBe('playing');
    const ev = m.tick(0.6);
    expect(ev.ended).toBe(0);
    expect(m.winner).toBe(0);
    expect(m.timeLeft).toBe(0);

    const draw = makeMatch({ deploySec: 0, durationSec: 1 });
    draw.tick(0.01);
    const d = draw.tick(1.1);
    expect(d.ended).toBeNull();
    expect(draw.phase).toBe('ended');
    expect(draw.winner).toBeNull();
  });

  it('sorts the scoreboard by score', () => {
    const m = makeMatch({ deploySec: 0 });
    m.tick(0.01);
    m.recordKill(2, 5, false, 'x');
    m.recordKill(2, 6, false, 'x');
    m.recordKill(1, 7, false, 'x');
    const board = m.board(0);
    expect(board.map((c) => c.id)).toEqual([2, 1, 0, 3]);
  });
});
